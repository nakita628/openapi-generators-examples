import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PortainerAPIKeySchema,
  PortainerHelmUserRepositorySchema,
  PortainerTeamMembershipSchema,
  PortainerUserSchema,
  UsersEffectiveAccessEntrySchema,
  UsersAccessTokenResponseSchema,
  UsersAddHelmRepoUrlPayloadSchema,
  UsersAdminInitPayloadSchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersUserAccessTokenCreatePayloadSchema,
  UsersUserCreatePayloadSchema,
  UsersUserUpdatePasswordPayloadSchema,
  UsersUserUpdatePayloadSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        'List Portainer users.\nNon-administrator users will only be able to list other non-administrator user accounts.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: restricted',
      operationId: 'UserList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortainerUserSchema))),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List users',
      tags: ['users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description:
        'Create a new Portainer user.\nOnly administrators can create users.\n**Access policy**: restricted',
      operationId: 'UserCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerUserSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '409': { description: 'User already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new user',
      tags: ['users'],
    }),
    validator('json', Schema.toStandardSchemaV1(UsersUserCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description:
        'Retrieve details about a user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
      operationId: 'UserInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerUserSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    describeRoute({
      description:
        'Update user details. A regular user account can only update his details.\nA regular user account cannot change their username or role.\n**Access policy**: authenticated',
      operationId: 'UserUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerUserSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '409': { description: 'Username already exist or the user is the last administrator' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersUserUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      description: 'Remove a user.\n**Access policy**: administrator',
      operationId: 'UserDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '409': { description: 'User is the last administrator' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/effective-access',
    describeRoute({
      description:
        'Returns the resolved role for each environment the user can access,\nfollowing the policy precedence used by the access viewer\n(user-endpoint, user-group, team-endpoint, team-group).\nEnvironments where the user has no role are omitted.\n**Access policy**: restricted',
      operationId: 'UserEffectiveAccessInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UsersEffectiveAccessEntrySchema)),
              ),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [], jwt: [] }],
      summary: "Inspect a user's effective access on every environment",
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/helm/repositories',
    describeRoute({
      description: 'Inspect a user helm repositories.\n**Access policy**: authenticated',
      operationId: 'HelmUserRepositoriesList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsersHelmUserRepositoryResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List a users helm repositories',
      tags: ['helm'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/helm/repositories',
    describeRoute({
      description: 'Create a user helm repository.\n**Access policy**: authenticated',
      operationId: 'HelmUserRepositoryCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerHelmUserRepositorySchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a user helm repository',
      tags: ['helm'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersAddHelmRepoUrlPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/helm/repositories/:repositoryID',
    describeRoute({
      description: '**Access policy**: authenticated',
      operationId: 'HelmUserRepositoryDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete a users helm repositoryies',
      tags: ['helm'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          repositoryID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/memberships',
    describeRoute({
      description: 'Inspect a user memberships.\n**Access policy**: restricted',
      operationId: 'UserMembershipsInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerTeamMembershipSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a user memberships',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/passwd',
    describeRoute({
      description: 'Update password for the specified user.\n**Access policy**: authenticated',
      operationId: 'UserUpdatePassword',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update password for a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersUserUpdatePasswordPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/tokens',
    describeRoute({
      description:
        'Gets all API keys for a user.\nOnly the calling user or admin can retrieve api-keys.\n**Access policy**: authenticated',
      operationId: 'UserGetAPIKeys',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortainerAPIKeySchema))),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Get all API keys for a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/tokens',
    describeRoute({
      description:
        'Generates an API key for a user.\nOnly the calling user can generate a token for themselves.\nPassword is required only for internal authentication.\n**Access policy**: restricted',
      operationId: 'UserGenerateAPIKey',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsersAccessTokenResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '500': { description: 'Server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Generate an API key for a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersUserAccessTokenCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/tokens/:keyID',
    describeRoute({
      description:
        'Remove an api-key associated to a user..\nOnly the calling user or admin can remove api-key.\n**Access policy**: authenticated',
      operationId: 'UserRemoveAPIKey',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove an api-key associated to a user',
      tags: ['users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          keyID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/admin/check',
    describeRoute({
      description:
        'Check if an administrator account exists in the database.\n**Access policy**: public',
      operationId: 'UserAdminCheck',
      responses: { '204': { description: 'Success' }, '404': { description: 'User not found' } },
      summary: 'Check administrator account existence',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/admin/init',
    describeRoute({
      description:
        "Initialize the 'admin' user account.\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)",
      operationId: 'UserAdminInit',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerUserSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Access denied - invalid or missing setup token' },
        '409': { description: 'Admin user already initialized' },
        '500': { description: 'Server error' },
      },
      summary: 'Initialize administrator account',
      tags: ['users'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-setup-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersAdminInitPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      description:
        'Retrieve details about the current  user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
      operationId: 'CurrentUserInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortainerUserSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'User not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect the current user user',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
