import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UsersSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('addUser', { description: 'The id of the action' }),
                    data: Type.Object({
                      addedUser: Type.Object({
                        password: Type.Optional(
                          Type.String({
                            description:
                              'this password will be hashed for you if the `isPreHashed` is set on false',
                            examples: ['passwdWillBeStoredHashed'],
                          }),
                        ),
                        role: Type.Optional(
                          Type.Array(Type.String({ examples: ['user'] }), {
                            description: "defined user's permissions",
                          }),
                        ),
                        username: Type.Optional(Type.String({ examples: ['John Doe'] })),
                      }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(UsersSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getRole', { description: 'The id of the action' }),
                    data: Type.Array(
                      Type.Object({
                        id: Type.Union(
                          [
                            Type.Literal('inventory'),
                            Type.Literal('compliance'),
                            Type.Literal('administrator'),
                            Type.Literal('etc'),
                          ],
                          { description: 'Name of the role' },
                        ),
                        rights: Type.Array(
                          Type.Union([Type.Literal('node_read'), Type.Literal('userAccount_all')]),
                          { description: "Role's rights" },
                        ),
                      }),
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateUser', { description: 'The id of the action' }),
                    data: Type.Object({
                      updatedUser: Type.Object({
                        password: Type.String({
                          description: 'New password given',
                          examples: ['Titi'],
                        }),
                        role: Type.Array(Type.String({ examples: ['user'] }), {
                          description: "defined user's permissions",
                        }),
                        username: Type.String({ description: 'New Username', examples: ['Titi'] }),
                      }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(Type.Object({ username: Type.String({ examples: ['JaneDoe'] }) })),
    ),
    validator('json', toStandardSchemaV1(UsersSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getUserInfo', { description: 'The id of the action' }),
                    data: Type.Object({
                      digest: Type.Union([
                        Type.Literal('BCRYPT'),
                        Type.Literal('SHA512'),
                        Type.Literal('SHA256'),
                        Type.Literal('SHA1'),
                        Type.Literal('MD5'),
                      ]),
                      users: Type.Array(UsersSchema),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('reloadUserConf', { description: 'The id of the action' }),
                    data: Type.Object({
                      reload: Type.Object({ status: Type.String({ examples: ['Done'] }) }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteUser', { description: 'The id of the action' }),
                    data: Type.Object({
                      deletedUser: Type.Object({
                        username: Type.String({
                          description: 'Username of the deleted user',
                          examples: ['Toto'],
                        }),
                      }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
      toStandardSchemaV1(Type.Object({ username: Type.String({ examples: ['JaneDoe'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
