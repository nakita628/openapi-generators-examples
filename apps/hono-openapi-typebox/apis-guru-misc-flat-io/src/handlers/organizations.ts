import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FlatErrorResponseSchema,
  LtiCredentialsSchema,
  LtiCredentialsCreationSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationCreationSchema,
  UserAdminUpdateSchema,
  UserCreationSchema,
  UserDetailsAdminSchema,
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

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    describeRoute({
      operationId: 'listOrganizationInvitations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OrganizationInvitationSchema))),
            },
          },
          description: 'List of invitations',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
      summary: 'List the organization invitations',
      tags: ['Organization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          role: Type.Optional(
            Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(Type.String()),
          previous: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations',
    describeRoute({
      description:
        "This method creates and sends invitation for teachers and admins.\n\nInvitations can only be used by new Flat users or users who are not part of the organization yet.\n\nIf the email of the user is already associated to a user of your organization, the API will simply update the role of the existing user and won't send an invitation. In this case, the property `usedBy` will be directly filled with the uniquer identifier of the corresponding user.\n",
      operationId: 'createOrganizationInvitation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationInvitationSchema)),
            },
          },
          description: 'New invitation created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Create a new invitation to join the organization',
      tags: ['Organization'],
    }),
    validator('json', toStandardSchemaV1(OrganizationInvitationCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/invitations/:invitation',
    describeRoute({
      operationId: 'removeOrganizationInvitation',
      responses: {
        '204': { description: 'The invitation has been removed' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Remove an organization invitation',
      tags: ['Organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ invitation: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/lti/credentials',
    describeRoute({
      operationId: 'listLtiCredentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LtiCredentialsSchema))),
            },
          },
          description: 'The list of LTI Credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not admin of an organization',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti', 'edu.admin.lti.readonly'] }],
      summary: 'List LTI 1.x credentials',
      tags: ['Organization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/lti/credentials',
    describeRoute({
      description:
        'Flat for Education is a Certified LTI Provider. You can use these API methods to automate the creation of LTI credentials. You can read more about our LTI implementation, supported components and LTI Endpoints in our [Developer Documentation](https://flat.io/developers/docs/lti/).\n',
      operationId: 'createLtiCredentials',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LtiCredentialsSchema)) },
          },
          description: 'The LTI Credentials',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not admin of an organization',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti'] }],
      summary: 'Create a new couple of LTI 1.x credentials',
      tags: ['Organization'],
    }),
    validator('json', toStandardSchemaV1(LtiCredentialsCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/lti/credentials/:credentials',
    describeRoute({
      operationId: 'revokeLtiCredentials',
      responses: {
        '204': { description: 'Credentials revoked' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not admin of an organization',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Credentials not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.lti'] }],
      summary: 'Revoke LTI 1.x credentials',
      tags: ['Organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ credentials: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users',
    describeRoute({
      operationId: 'listOrganizationUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserDetailsAdminSchema))),
            },
          },
          description: 'List of users',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
      summary: 'List the organization users',
      tags: ['Organization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(Type.String()),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          next: Type.Optional(Type.String()),
          previous: Type.Optional(Type.String()),
          role: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')]),
            ),
          ),
          q: Type.Optional(Type.String()),
          group: Type.Optional(Type.Array(Type.String())),
          noActiveLicense: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          licenseExpirationDate: Type.Optional(Type.Array(Type.String())),
          onlyIds: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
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
    '/organizations/users',
    describeRoute({
      operationId: 'createOrganizationUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserDetailsAdminSchema)) },
          },
          description: 'New user created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Create a new user account',
      tags: ['Organization'],
    }),
    validator('json', toStandardSchemaV1(UserCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users/count',
    describeRoute({
      operationId: 'countOrgaUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
          description: 'Number of users',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users', 'edu.admin.users.readonly'] }],
      summary: 'Count the organization users using the provided filters',
      tags: ['Organization'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          role: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('user'), Type.Literal('teacher'), Type.Literal('admin')]),
            ),
          ),
          q: Type.Optional(Type.String()),
          group: Type.Optional(Type.Array(Type.String())),
          noActiveLicense: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/users/:user',
    describeRoute({
      operationId: 'updateOrganizationUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserDetailsAdminSchema)) },
          },
          description: 'User updated',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Update account information',
      tags: ['Organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user: Type.String() }))),
    validator('json', toStandardSchemaV1(UserAdminUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/users/:user',
    describeRoute({
      description:
        'This operation removes an account from Flat and its data, including:\n* The music scores created by this user (documents, history, comments, collaboration information)\n* Education related data (assignments and classroom information)\n',
      operationId: 'removeOrganizationUser',
      responses: {
        '204': { description: 'User deleted' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['edu.admin', 'edu.admin.users'] }],
      summary: 'Remove an account from Flat',
      tags: ['Organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          convertToIndividual: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
