import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UsersSchema } from '../components'

export const usermanagementHandler = new Hono()
  .post(
    '/usermanagement',
    describeRoute({
      description: 'Add a new user',
      operationId: 'addUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('addUser').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      addedUser: Schema.Struct({
                        password: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'this password will be hashed for you if the `isPreHashed` is set on false',
                            jsonSchemaExamples: ['passwdWillBeStoredHashed'],
                          }),
                        ),
                        role: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                          ).annotate({ description: "defined user's permissions" }),
                        ),
                        username: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
                        ),
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: 'Add user',
      tags: ['🧩 User Management'],
    }),
    validator('json', Schema.toStandardSchemaV1(UsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usermanagement/roles',
    describeRoute({
      description: 'Get all available roles and their rights',
      operationId: 'getRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getRole').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Array(
                      Schema.Struct({
                        id: Schema.Literals([
                          'inventory',
                          'compliance',
                          'administrator',
                          'etc',
                        ]).annotate({ description: 'Name of the role' }),
                        rights: Schema.Array(
                          Schema.Literals(['node_read', 'userAccount_all']),
                        ).annotate({ description: "Role's rights" }),
                      }),
                    ),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Roles information',
        },
      },
      summary: 'List all roles',
      tags: ['🧩 User Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usermanagement/update/:username',
    describeRoute({
      description:
        'Rename, change password (pre-hashed or not) and change permission of an user. If a parameter is empty, it will be ignored.',
      operationId: 'updateUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateUser').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      updatedUser: Schema.Struct({
                        password: Schema.String.annotate({
                          description: 'New password given',
                          jsonSchemaExamples: ['Titi'],
                        }),
                        role: Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
                        ).annotate({ description: "defined user's permissions" }),
                        username: Schema.String.annotate({
                          description: 'New Username',
                          jsonSchemaExamples: ['Titi'],
                        }),
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: "Update user's infos",
      tags: ['🧩 User Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usermanagement/users',
    describeRoute({
      description: 'Get the list of all present users and their permissions',
      operationId: 'getUserInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getUserInfo').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      digest: Schema.Literals(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
                      users: Schema.Array(UsersSchema),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Users information',
        },
      },
      summary: 'List all users',
      tags: ['🧩 User Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usermanagement/users/reload',
    describeRoute({
      description: 'Reload the users from the file system, in the configuration file',
      operationId: 'reloadUserConf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('reloadUserConf').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      reload: Schema.Struct({
                        status: Schema.String.annotate({ jsonSchemaExamples: ['Done'] }),
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Reload information',
        },
      },
      summary: 'Reload user',
      tags: ['🧩 User Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usermanagement/:username',
    describeRoute({
      description: 'Delete the user and his permissions',
      operationId: 'deleteUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteUser').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      deletedUser: Schema.Struct({
                        username: Schema.String.annotate({
                          description: 'Username of the deleted user',
                          jsonSchemaExamples: ['Toto'],
                        }),
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Deleted user',
        },
      },
      summary: 'Delete an user',
      tags: ['🧩 User Management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
