import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
                  data: v.object({
                    addedUser: v.partial(
                      v.object({
                        password: v.pipe(
                          v.string(),
                          v.description(
                            'this password will be hashed for you if the `isPreHashed` is set on false',
                          ),
                          v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
                        ),
                        role: v.pipe(
                          v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
                          v.description("defined user's permissions"),
                        ),
                        username: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
                      }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('getRole'), v.description('The id of the action')),
                  data: v.array(
                    v.object({
                      id: v.pipe(
                        v.picklist(['inventory', 'compliance', 'administrator', 'etc']),
                        v.description('Name of the role'),
                      ),
                      rights: v.pipe(
                        v.array(v.picklist(['node_read', 'userAccount_all'])),
                        v.description("Role's rights"),
                      ),
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('updateUser'), v.description('The id of the action')),
                  data: v.object({
                    updatedUser: v.object({
                      password: v.pipe(
                        v.string(),
                        v.description('New password given'),
                        v.metadata({ examples: ['Titi'] }),
                      ),
                      role: v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
                        v.description("defined user's permissions"),
                      ),
                      username: v.pipe(
                        v.string(),
                        v.description('New Username'),
                        v.metadata({ examples: ['Titi'] }),
                      ),
                    }),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
    ),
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
                v.object({
                  action: v.pipe(v.literal('getUserInfo'), v.description('The id of the action')),
                  data: v.object({
                    digest: v.picklist(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
                    users: v.array(UsersSchema),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('reloadUserConf'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({
                    reload: v.object({
                      status: v.pipe(v.string(), v.metadata({ examples: ['Done'] })),
                    }),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('deleteUser'), v.description('The id of the action')),
                  data: v.object({
                    deletedUser: v.object({
                      username: v.pipe(
                        v.string(),
                        v.description('Username of the deleted user'),
                        v.metadata({ examples: ['Toto'] }),
                      ),
                    }),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
