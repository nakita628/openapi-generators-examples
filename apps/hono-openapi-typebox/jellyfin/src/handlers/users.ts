import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordPinDtoSchema,
  ForgotPasswordResultSchema,
  PinRedeemResultSchema,
  ProblemDetailsSchema,
  QuickConnectDtoSchema,
  UpdateUserPasswordSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserPolicySchema,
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

export const usersHandler = new Hono()
  .get(
    '/Users',
    describeRoute({
      tags: ['User'],
      summary: 'Gets a list of users.',
      operationId: 'GetUsers',
      responses: {
        '200': {
          description: 'Users returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserDtoSchema))) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserDtoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserDtoSchema))),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isHidden: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          isDisabled: Type.Optional(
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
  .post(
    '/Users',
    describeRoute({
      tags: ['User'],
      summary: 'Updates a user.',
      operationId: 'UpdateUser',
      responses: {
        '204': { description: 'User updated.' },
        '400': {
          description: 'User information was not supplied.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User update forbidden.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    ),
    validator('json', toStandardSchemaV1(UserDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/:userId',
    describeRoute({
      tags: ['User'],
      summary: 'Gets a user by Id.',
      operationId: 'GetUserById',
      responses: {
        '200': {
          description: 'User returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(UserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(UserDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'User not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['IgnoreParentalControl', 'DefaultAuthorization'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Users/:userId',
    describeRoute({
      tags: ['User'],
      summary: 'Deletes a user.',
      operationId: 'DeleteUser',
      responses: {
        '204': { description: 'User deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'User not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/:userId/Policy',
    describeRoute({
      tags: ['User'],
      summary: 'Updates a user policy.',
      operationId: 'UpdateUserPolicy',
      responses: {
        '204': { description: 'User policy updated.' },
        '400': {
          description: 'User policy was not supplied.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User policy update forbidden.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UserPolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateByName',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Authenticates a user by name.',
      operationId: 'AuthenticateUserByName',
      responses: {
        '200': {
          description: 'User authenticated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthenticationResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(AuthenticationResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(AuthenticationResultSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AuthenticateUserByNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/AuthenticateWithQuickConnect',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Authenticates a user with quick connect.',
      operationId: 'AuthenticateWithQuickConnect',
      responses: {
        '200': {
          description: 'User authenticated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthenticationResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(AuthenticationResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(AuthenticationResultSchema)),
            },
          },
        },
        '400': { description: 'Missing token.' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('json', toStandardSchemaV1(QuickConnectDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Configuration',
    describeRoute({
      tags: ['User'],
      summary: 'Updates a user configuration.',
      operationId: 'UpdateUserConfiguration',
      responses: {
        '204': { description: 'User configuration updated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User configuration update forbidden.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    ),
    validator('json', toStandardSchemaV1(UserConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Initiates the forgot password process for a local user.',
      operationId: 'ForgotPassword',
      responses: {
        '200': {
          description: 'Password reset process started.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ForgotPasswordResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ForgotPasswordResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ForgotPasswordResultSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ForgotPasswordDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/ForgotPassword/Pin',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Redeems a forgot password pin.',
      operationId: 'ForgotPasswordPin',
      responses: {
        '200': {
          description: 'Pin reset process started.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinRedeemResultSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(PinRedeemResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(PinRedeemResultSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ForgotPasswordPinDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/Me',
    describeRoute({
      tags: ['User'],
      summary: 'Gets the user based on auth token.',
      operationId: 'GetCurrentUser',
      responses: {
        '200': {
          description: 'User returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(UserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(UserDtoSchema)),
            },
          },
        },
        '400': {
          description: 'Token is not owned by a user.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/New',
    describeRoute({
      tags: ['User'],
      summary: 'Creates a user.',
      operationId: 'CreateUserByName',
      responses: {
        '200': {
          description: 'User created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(UserDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(UserDtoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('json', toStandardSchemaV1(CreateUserByNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Users/Password',
    describeRoute({
      tags: ['User'],
      summary: "Updates a user's password.",
      operationId: 'UpdateUserPassword',
      responses: {
        '204': { description: 'Password successfully reset.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User is not allowed to update the password.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '404': {
          description: 'User not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ userId: Type.Optional(Type.String({ format: 'uuid' })) })),
    ),
    validator('json', toStandardSchemaV1(UpdateUserPasswordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Users/Public',
    describeRoute({
      tags: ['User'],
      summary: 'Gets a list of publicly visible users for display on a login screen.',
      operationId: 'GetPublicUsers',
      responses: {
        '200': {
          description: 'Public users returned.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserDtoSchema))) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserDtoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserDtoSchema))),
            },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
