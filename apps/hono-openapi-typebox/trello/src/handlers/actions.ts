import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ActionFieldsSchema,
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  CardSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  TrelloListSchema,
  MemberFieldsSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
} from '../components'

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

export const actionsHandler = new Hono()
  .get(
    '/actions/:id',
    describeRoute({
      tags: [],
      summary: 'Get an Action',
      description:
        'Get an Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          display: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          entities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(Type.String({ default: 'all' })),
          member: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash,fullName,initials,username' }),
          ),
          memberCreator: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash,fullName,initials,username' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id',
    describeRoute({
      tags: [],
      summary: 'Update an Action',
      description:
        'Update a specific Action. Only comment actions can be updated. Used to edit the content of a comment.\n',
      operationId: 'put-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ text: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:id',
    describeRoute({
      tags: [],
      summary: 'Delete an Action',
      description: 'Delete a specific action. Only comment actions can be deleted.\n',
      operationId: 'delete-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a specific field on an Action',
      description:
        'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-field',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ActionSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board for an Action',
      description: 'Get the Board for an Action',
      operationId: 'get-actions-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(BoardFieldsSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/card',
    describeRoute({
      tags: [],
      summary: 'Get the Card for an Action',
      description: 'Get the card for an action',
      operationId: 'get-actions-id-card',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([CardFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/list',
    describeRoute({
      tags: [],
      summary: 'Get the List for an Action',
      description: 'Get the List for an Action',
      operationId: 'get-actions-id-list',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TrelloListSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([ListFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/member',
    describeRoute({
      tags: [],
      summary: 'Get the Member of an Action',
      description:
        'Gets the member of an action (not the creator)\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-member',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/memberCreator',
    describeRoute({
      tags: [],
      summary: 'Get the Member Creator of an Action',
      description:
        'Get the Member who created the Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-membercreator',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/organization',
    describeRoute({
      tags: [],
      summary: 'Get the Organization of an Action',
      description: 'Get the Organization of an Action',
      operationId: 'get-actions-id-organization',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id/text',
    describeRoute({
      tags: [],
      summary: 'Update a Comment Action',
      description: 'Update a comment action\n',
      operationId: 'put-actions-id-text',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ value: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions',
    describeRoute({
      tags: [],
      summary: "Get Action's Reactions",
      description: 'List reactions for an action',
      operationId: 'get-actions-idaction-reactions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idAction: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          member: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          emoji: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:idAction/reactions',
    describeRoute({
      tags: [],
      summary: 'Create Reaction for Action',
      description: 'Adds a new reaction to an action\n',
      operationId: 'post-actions-idaction-reactions',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idAction: TrelloIDSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          shortName: Type.Optional(
            Type.String({
              description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
            }),
          ),
          skinVariation: Type.Optional(
            Type.String({
              description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
            }),
          ),
          native: Type.Optional(
            Type.String({
              description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
            }),
          ),
          unified: Type.Optional(
            Type.String({
              description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions/:id',
    describeRoute({
      tags: [],
      summary: "Get Action's Reaction",
      description: 'Get information for a reaction',
      operationId: 'get-actions-idaction-reactions-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          member: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          emoji: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    describeRoute({
      tags: [],
      summary: "Delete Action's Reaction",
      description: 'Deletes a reaction\n',
      operationId: 'delete-actions-idaction-reactions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    describeRoute({
      tags: [],
      summary: "List Action's summary of Reactions",
      description: 'List a summary of all reactions for an action',
      operationId: 'get-actions-idaction-reactionsummary',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idAction: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
