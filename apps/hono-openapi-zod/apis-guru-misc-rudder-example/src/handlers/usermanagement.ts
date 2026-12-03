import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z.literal('addUser').meta({ description: 'The id of the action' }),
                  data: z.object({
                    addedUser: z.object({
                      password: z
                        .string()
                        .meta({
                          description:
                            'this password will be hashed for you if the `isPreHashed` is set on false',
                          examples: ['passwdWillBeStoredHashed'],
                        })
                        .exactOptional(),
                      role: z
                        .array(z.string().meta({ examples: ['user'] }))
                        .meta({ description: "defined user's permissions" })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ examples: ['John Doe'] })
                        .exactOptional(),
                    }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: 'Add user',
      tags: ['🧩 User Management'],
    }),
    validator('json', UsersSchema),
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
                z.object({
                  action: z.literal('getRole').meta({ description: 'The id of the action' }),
                  data: z.array(
                    z.object({
                      id: z
                        .enum(['inventory', 'compliance', 'administrator', 'etc'])
                        .meta({ description: 'Name of the role' }),
                      rights: z
                        .array(z.enum(['node_read', 'userAccount_all']))
                        .meta({ description: "Role's rights" }),
                    }),
                  ),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('updateUser').meta({ description: 'The id of the action' }),
                  data: z.object({
                    updatedUser: z.object({
                      password: z
                        .string()
                        .meta({ description: 'New password given', examples: ['Titi'] }),
                      role: z
                        .array(z.string().meta({ examples: ['user'] }))
                        .meta({ description: "defined user's permissions" }),
                      username: z
                        .string()
                        .meta({ description: 'New Username', examples: ['Titi'] }),
                    }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: "Update user's infos",
      tags: ['🧩 User Management'],
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) })),
    validator('json', UsersSchema),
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
                z.object({
                  action: z.literal('getUserInfo').meta({ description: 'The id of the action' }),
                  data: z.object({
                    digest: z.enum(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
                    users: z.array(UsersSchema),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('reloadUserConf').meta({ description: 'The id of the action' }),
                  data: z.object({
                    reload: z.object({ status: z.string().meta({ examples: ['Done'] }) }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
                z.object({
                  action: z.literal('deleteUser').meta({ description: 'The id of the action' }),
                  data: z.object({
                    deletedUser: z.object({
                      username: z
                        .string()
                        .meta({ description: 'Username of the deleted user', examples: ['Toto'] }),
                    }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Deleted user',
        },
      },
      summary: 'Delete an user',
      tags: ['🧩 User Management'],
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
