import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, CollaborationSchema, CollaborationsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const collaborationsHandler = new Hono()
  .get(
    '/collaborations',
    describeRoute({
      description: 'Retrieves all pending collaboration invites for this user.',
      operationId: 'get_collaborations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollaborationsSchema)) },
          },
          description:
            'Returns a collection of pending collaboration objects.\n\nIf the user has no pending collaborations, the collection\nwill be empty.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List pending collaborations',
      tags: ['Collaborations (List)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Literal('pending'),
          fields: Type.Optional(Type.Array(Type.String())),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaborations',
    describeRoute({
      description:
        "Adds a collaboration for a single user or a single group to a file\nor folder.\n\nCollaborations can be created using email address, user IDs, or a\ngroup IDs.\n\nIf a collaboration is being created with a group, access to\nthis endpoint is dependent on the group's ability to be invited.",
      operationId: 'post_collaborations',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollaborationSchema)) },
          },
          description: 'Returns a new collaboration object.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the user does not have the\nright permissions to create the collaboration.\n\n* `forbidden_by_policy`: Creating a\ncollaboration is forbidden due to information\nbarrier restrictions.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create collaboration',
      tags: ['Collaborations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          notify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessible_by: Type.Object(
            {
              id: Type.Optional(
                Type.String({
                  description:
                    'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
                  examples: ['23522323'],
                }),
              ),
              login: Type.Optional(
                Type.String({
                  description:
                    'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
                  examples: ['john@example.com'],
                }),
              ),
              type: Type.Union([Type.Literal('user'), Type.Literal('group')], {
                description: 'The type of collaborator to invite.',
                examples: ['user'],
              }),
            },
            { description: 'The user or group to give access to the item.' },
          ),
          can_view_path: Type.Optional(
            Type.Boolean({
              description:
                "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
              examples: [true],
            }),
          ),
          expires_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
              examples: ['2019-08-29T23:59:00-07:00'],
            }),
          ),
          item: Type.Object(
            {
              id: Type.String({
                description: 'The ID of the item that will be granted access to',
                examples: ['11446498'],
              }),
              type: Type.Union([Type.Literal('file'), Type.Literal('folder')], {
                description:
                  'The type of the item that this collaboration will be\ngranted access to',
                examples: ['file'],
              }),
            },
            { description: 'The item to attach the comment to.' },
          ),
          role: Type.Union(
            [
              Type.Literal('editor'),
              Type.Literal('viewer'),
              Type.Literal('previewer'),
              Type.Literal('uploader'),
              Type.Literal('previewer uploader'),
              Type.Literal('viewer uploader'),
              Type.Literal('co-owner'),
            ],
            { description: 'The level of access granted.', examples: ['editor'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaborations/:collaboration_id',
    describeRoute({
      description: 'Retrieves a single collaboration.',
      operationId: 'get_collaborations_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollaborationSchema)) },
          },
          description: 'Returns a collaboration object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get collaboration',
      tags: ['Collaborations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collaboration_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collaborations/:collaboration_id',
    describeRoute({
      description:
        'Updates a collaboration.\nCan be used to change the owner of an item, or to\naccept collaboration invites.',
      operationId: 'put_collaborations_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollaborationSchema)) },
          },
          description: 'Returns an updated collaboration object unless the owner has changed.',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollaborationSchema)) },
          },
          description:
            'If the role is changed to `owner`, the collaboration is deleted\nand a new collaboration is created. The previous `owner` of\nthe old collaboration will be a `co-owner` on the new collaboration.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error if the authenticated user does not have the right\npermissions to update the collaboration.\n\nAdditionally, this error may occur when attempting to update the\n`expires_at` field for the collaboration without the **Automatically\nremove invited collaborators: Allow folder owners to extend the expiry\ndate** setting enabled in the admin dashboard of the enterprise.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update collaboration',
      tags: ['Collaborations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collaboration_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          can_view_path: Type.Optional(
            Type.Boolean({
              description:
                "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly owner or co-owners can invite collaborators with a `can_view_path` of\n`true`.\n\n`can_view_path` can only be used for folder collaborations.",
              examples: [true],
            }),
          ),
          expires_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
              examples: ['2019-08-29T23:59:00-07:00'],
            }),
          ),
          role: Type.Union(
            [
              Type.Literal('editor'),
              Type.Literal('viewer'),
              Type.Literal('previewer'),
              Type.Literal('uploader'),
              Type.Literal('previewer uploader'),
              Type.Literal('viewer uploader'),
              Type.Literal('co-owner'),
              Type.Literal('owner'),
            ],
            { description: 'The level of access granted.', examples: ['editor'] },
          ),
          status: Type.Optional(
            Type.Union(
              [Type.Literal('pending'), Type.Literal('accepted'), Type.Literal('rejected')],
              {
                description:
                  '<!--alex ignore reject-->\nSet the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
                examples: ['accepted'],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaborations/:collaboration_id',
    describeRoute({
      description: 'Deletes a single collaboration.',
      operationId: 'delete_collaborations_id',
      responses: {
        '204': {
          description:
            'A blank response is returned if the collaboration was\nsuccessfully deleted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove collaboration',
      tags: ['Collaborations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collaboration_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
