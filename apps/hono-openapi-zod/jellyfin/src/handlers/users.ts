import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(UserDtoSchema)) },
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
      z.object({
        isHidden: z.stringbool().exactOptional(),
        isDisabled: z.stringbool().exactOptional(),
      }),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User update forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    validator('json', UserDtoSchema.meta({ description: 'Class UserDto.' })),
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
            'application/json': { schema: resolver(UserDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'User not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('param', z.object({ userId: z.uuid() })),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('param', z.object({ userId: z.uuid() })),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'User policy update forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('param', z.object({ userId: z.uuid() })),
    validator('json', UserPolicySchema),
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
            'application/json': { schema: resolver(AuthenticationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AuthenticationResultSchema),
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
    validator(
      'json',
      AuthenticateUserByNameSchema.meta({
        description: 'The authenticate user by name request body.',
      }),
    ),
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
            'application/json': { schema: resolver(AuthenticationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(AuthenticationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(AuthenticationResultSchema),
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
    validator(
      'json',
      QuickConnectDtoSchema.meta({ description: 'The quick connect request body.' }),
    ),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    validator('json', UserConfigurationSchema.meta({ description: 'Class UserConfiguration.' })),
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
            'application/json': { schema: resolver(ForgotPasswordResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ForgotPasswordResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ForgotPasswordResultSchema),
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
    validator(
      'json',
      ForgotPasswordDtoSchema.meta({ description: 'Forgot Password request body DTO.' }),
    ),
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
            'application/json': { schema: resolver(PinRedeemResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PinRedeemResultSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PinRedeemResultSchema) },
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
    validator(
      'json',
      ForgotPasswordPinDtoSchema.meta({
        description: 'Forgot Password Pin enter request body DTO.',
      }),
    ),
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
            'application/json': { schema: resolver(UserDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserDtoSchema) },
          },
        },
        '400': {
          description: 'Token is not owned by a user.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
            'application/json': { schema: resolver(UserDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(UserDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(UserDtoSchema) },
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
    validator(
      'json',
      CreateUserByNameSchema.meta({ description: 'The create user by name request body.' }),
    ),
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
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'User not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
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
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    validator(
      'json',
      UpdateUserPasswordSchema.meta({ description: 'The update user password request body.' }),
    ),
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
            'application/json': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(UserDtoSchema)) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(UserDtoSchema)) },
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
