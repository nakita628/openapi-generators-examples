import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  UserSchema,
  UserCreationSchema,
  CredentialsSchema,
  CredentialsListSchema,
  CredentialsWithSecretSchema,
  GroupSchema,
  GroupListSchema,
  UserListSchema,
  LoginInformationSchema,
  ExternalLoginInformationSchema,
  AuthenticationTokenSchema,
  GroupCreationSchema,
  PolicySchema,
  PolicyListSchema,
  ExternalPrincipalListSchema,
  ExternalPrincipalCreationSchema,
  ExternalPrincipalSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  NotFoundResponse,
  ConflictResponse,
  BadRequestResponse,
  ForbiddenResponse,
  ValidationErrorResponse,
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

export const authHandler = new Hono()
  .post(
    '/auth/login',
    describeRoute({
      tags: ['auth'],
      operationId: 'login',
      summary: 'perform a login',
      security: [],
      responses: {
        '200': {
          description: 'successful login',
          headers: {
            'Set-Cookie': {
              schema: { type: 'string', example: 'access_token=abcde12356; Path=/; HttpOnly' },
            },
          },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthenticationTokenSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(LoginInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/external/principal/login',
    describeRoute({
      tags: ['external', 'experimental', 'auth'],
      operationId: 'externalPrincipalLogin',
      summary: 'perform a login using an external authenticator',
      security: [],
      responses: {
        '200': {
          description: 'successful external login',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthenticationTokenSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExternalLoginInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users',
    describeRoute({
      tags: ['auth'],
      operationId: 'listUsers',
      summary: 'list users',
      responses: {
        '200': {
          description: 'user list',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
    '/auth/users',
    describeRoute({
      tags: ['auth'],
      operationId: 'createUser',
      summary: 'create user',
      responses: {
        '201': {
          description: 'user',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '400': {
          description: 'validation error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': UnauthorizedResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UserCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId',
    describeRoute({
      tags: ['auth'],
      operationId: 'getUser',
      summary: 'get user',
      responses: {
        '200': {
          description: 'user',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId',
    describeRoute({
      tags: ['auth'],
      operationId: 'deleteUser',
      summary: 'delete user',
      responses: {
        '204': { description: 'user deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups',
    describeRoute({
      tags: ['auth'],
      operationId: 'listGroups',
      summary: 'list groups',
      responses: {
        '200': {
          description: 'group list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
    '/auth/groups',
    describeRoute({
      tags: ['auth'],
      operationId: 'createGroup',
      summary: 'create group',
      responses: {
        '201': {
          description: 'group',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(GroupCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId',
    describeRoute({
      tags: ['auth'],
      operationId: 'getGroup',
      summary: 'get group',
      responses: {
        '200': {
          description: 'group',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId',
    describeRoute({
      tags: ['auth'],
      operationId: 'deleteGroup',
      summary: 'delete group',
      responses: {
        '204': { description: 'group deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/policies',
    describeRoute({
      tags: ['auth'],
      operationId: 'listPolicies',
      summary: 'list policies',
      responses: {
        '200': {
          description: 'policy list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
    '/auth/policies',
    describeRoute({
      tags: ['auth'],
      operationId: 'createPolicy',
      summary: 'create policy',
      responses: {
        '201': {
          description: 'policy',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'getPolicy',
      summary: 'get policy',
      responses: {
        '200': {
          description: 'policy',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ policyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'updatePolicy',
      summary: 'update policy',
      responses: {
        '200': {
          description: 'policy',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
        },
        '400': ValidationErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ policyId: Type.String() }))),
    validator('json', toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'deletePolicy',
      summary: 'delete policy',
      responses: {
        '204': { description: 'policy deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ policyId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/members',
    describeRoute({
      tags: ['auth'],
      operationId: 'listGroupMembers',
      summary: 'list group members',
      responses: {
        '200': {
          description: 'group member list',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
  .put(
    '/auth/groups/:groupId/members/:userId',
    describeRoute({
      tags: ['auth'],
      operationId: 'addGroupMembership',
      summary: 'add group membership',
      responses: {
        '201': { description: 'membership added successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), userId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    describeRoute({
      tags: ['auth'],
      operationId: 'deleteGroupMembership',
      summary: 'delete group membership',
      responses: {
        '204': { description: 'membership deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), userId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials',
    describeRoute({
      tags: ['auth'],
      operationId: 'listUserCredentials',
      summary: 'list user credentials',
      responses: {
        '200': {
          description: 'credential list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CredentialsListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
    '/auth/users/:userId/credentials',
    describeRoute({
      tags: ['auth'],
      operationId: 'createCredentials',
      summary: 'create credentials',
      responses: {
        '201': {
          description: 'credentials',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsWithSecretSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'getCredentials',
      summary: 'get credentials',
      responses: {
        '200': {
          description: 'credentials',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CredentialsSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), accessKeyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'deleteCredentials',
      summary: 'delete credentials',
      responses: {
        '204': { description: 'credentials deleted successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), accessKeyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/groups',
    describeRoute({
      tags: ['auth'],
      operationId: 'listUserGroups',
      summary: 'list user groups',
      responses: {
        '200': {
          description: 'group list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
  .get(
    '/auth/users/:userId/policies',
    describeRoute({
      tags: ['auth'],
      operationId: 'listUserPolicies',
      summary: 'list user policies',
      responses: {
        '200': {
          description: 'policy list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          effective: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/users/:userId/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'attachPolicyToUser',
      summary: 'attach policy to user',
      responses: {
        '201': { description: 'policy attached successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), policyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'detachPolicyFromUser',
      summary: 'detach policy from user',
      responses: {
        '204': { description: 'policy detached successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String(), policyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/external/principals',
    describeRoute({
      tags: ['auth', 'external', 'experimental'],
      operationId: 'createUserExternalPrincipal',
      summary: 'attach external principal to user',
      responses: {
        '201': { description: 'external principal attached successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ principalId: Type.String() }))),
    validator('json', toStandardSchemaV1(ExternalPrincipalCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/external/principals',
    describeRoute({
      tags: ['auth', 'external', 'experimental'],
      operationId: 'deleteUserExternalPrincipal',
      summary: 'delete external principal from user',
      responses: {
        '204': { description: 'external principal detached successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ principalId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    describeRoute({
      tags: ['auth', 'external', 'experimental'],
      operationId: 'listUserExternalPrincipals',
      summary: 'list user external policies attached to a user',
      responses: {
        '200': {
          description: 'external principals list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExternalPrincipalListSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
  .get(
    '/auth/external/principals',
    describeRoute({
      tags: ['auth', 'external', 'experimental'],
      operationId: 'getExternalPrincipal',
      summary: 'describe external principal by id',
      responses: {
        '200': {
          description: 'external principal',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExternalPrincipalSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ principalId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/policies',
    describeRoute({
      tags: ['auth'],
      operationId: 'listGroupPolicies',
      summary: 'list group policies',
      responses: {
        '200': {
          description: 'policy list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyListSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          after: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -1,
                  () => 'must be >= -1',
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
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'attachPolicyToGroup',
      summary: 'attach policy to group',
      responses: {
        '201': { description: 'policy attached successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), policyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    describeRoute({
      tags: ['auth'],
      operationId: 'detachPolicyFromGroup',
      summary: 'detach policy from group',
      responses: {
        '204': { description: 'policy detached successfully' },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), policyId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
