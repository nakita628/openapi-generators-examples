import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type("'addUser'").describe('The id of the action'),
                  data: type({
                    addedUser: type({
                      'password?': type('string').describe(
                        'this password will be hashed for you if the `isPreHashed` is set on false',
                      ),
                      'role?': type('string[]').describe("defined user's permissions"),
                      'username?': 'string',
                    }),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'getRole'").describe('The id of the action'),
                  data: type(
                    type({
                      id: type("'inventory' | 'compliance' | 'administrator' | 'etc'").describe(
                        'Name of the role',
                      ),
                      rights: type("'node_read' | 'userAccount_all'")
                        .array()
                        .describe("Role's rights"),
                    }),
                  ).array(),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'updateUser'").describe('The id of the action'),
                  data: type({
                    updatedUser: type({
                      password: type('string').describe('New password given'),
                      role: type('string[]').describe("defined user's permissions"),
                      username: type('string').describe('New Username'),
                    }),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ username: 'string' })),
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
                type({
                  action: type("'getUserInfo'").describe('The id of the action'),
                  data: type({
                    digest: "'BCRYPT' | 'SHA512' | 'SHA256' | 'SHA1' | 'MD5'",
                    users: type(UsersSchema).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'reloadUserConf'").describe('The id of the action'),
                  data: type({ reload: type({ status: 'string' }) }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
                type({
                  action: type("'deleteUser'").describe('The id of the action'),
                  data: type({
                    deletedUser: type({
                      username: type('string').describe('Username of the deleted user'),
                    }),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
