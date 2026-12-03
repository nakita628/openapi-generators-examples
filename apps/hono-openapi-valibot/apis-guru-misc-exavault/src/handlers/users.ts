import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  UserCollectionResponseSchema,
  UserPermissionsSchema,
  UserResponseSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        'Get a list of the users in your account. There are three main types of searches you can do with this method:\n\n1. Search for a user by username. If you provide the `username` parameter in your call, then only the user who exactly matches that username will be in the list of matches. Any other parameters are ignored.\n1. Search for a user by individual filter fields (`nickname`,`email`,`role`,`status`,`homeDir`). Users in the list will be ones who match all of the filters you choose to search by. For example, you could look for users with the "admin" `role` AND `email` addresses ending in "*@acme.com". \n1. Search for a user by search string. If you provide the `search` parameter, users whose nickname OR email OR role OR homeDir match value your provide.\n\n**Notes:**\n\n- You must be an [admin-level user](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.\n- The homeDir is the full path to the user\'s home directory, not a resource ID or hash.',
      operationId: 'listUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: [
                  {
                    attributes: {
                      accessTimestamp: '2020-07-24 23:37:39',
                      accountName: 'exavault',
                      created: '2020-07-24T08:03:57-07:00',
                      email: 'test@example.com',
                      expiration: null,
                      firstLogin: false,
                      homeDir: '/',
                      modified: '2020-07-24T15:53:02-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: true,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'admin',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124421,
                    relationships: {
                      homeResource: { data: { id: 2536831, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                  {
                    attributes: {
                      accessTimestamp: '0000-00-00 00:00:00',
                      accountName: 'exavault',
                      created: '2020-07-24T08:08:51-07:00',
                      email: 'test@example.com',
                      expiration: null,
                      firstLogin: true,
                      homeDir: '/',
                      modified: '2020-07-24T08:08:51-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: true,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: true,
                        download: true,
                        list: true,
                        modify: true,
                        notification: true,
                        share: true,
                        upload: true,
                        viewFormData: true,
                      },
                      role: 'user',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124423,
                    relationships: {
                      homeResource: { data: { id: 2536831, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                  {
                    attributes: {
                      accessTimestamp: '0000-00-00 00:00:00',
                      accountName: 'exavault',
                      created: '2020-07-27T02:04:11-07:00',
                      email: 'test+4@example.com',
                      expiration: null,
                      firstLogin: false,
                      homeDir: '/Sample Files and Folders',
                      modified: '2020-07-27T02:04:11-07:00',
                      nickname: 'exavaultnickname',
                      onboarding: false,
                      permissions: {
                        changePassword: true,
                        delete: true,
                        deleteFormData: false,
                        download: true,
                        list: true,
                        modify: true,
                        notification: false,
                        share: true,
                        upload: true,
                        viewFormData: false,
                      },
                      role: 'user',
                      status: 1,
                      timeZone: 'America/Los_Angeles',
                      username: 'exavaultuser',
                    },
                    id: 124439,
                    relationships: {
                      homeResource: { data: { id: 2536835, type: 'resource' } },
                      ownerAccount: { data: { id: 251, type: 'account' } },
                    },
                    type: 'user',
                  },
                ],
                included: [],
                responseStatus: 200,
                returnedResults: 3,
                totalResults: 3,
              },
              schema: resolver(UserCollectionResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get a list of users',
      tags: ['Users'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          username: v.string(),
          homeResource: v.string(),
          nickname: v.string(),
          email: v.pipe(v.string(), v.metadata({ examples: ['*@example.co'] })),
          role: v.pipe(v.string(), v.metadata({ examples: ['use'] })),
          status: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.pipe(v.string(), v.metadata({ examples: ['homeDir,-modified'] })),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          include: v.string(),
        }),
      ),
    ),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description:
        'Adds a new user to the account. The user may be configured as an admin or standard user, and (if a standard user) may be assigned a restricted [home directory](/docs/account/04-users/00-introduction#setting-the-user-s-home-directory) and restricted [permissions](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions). \n\n**Notes:**\n\n- You must be an [admin-level user](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.',
      operationId: 'addUser',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessTimestamp: null,
                    accountName: 'exavault',
                    created: '2020-07-27T14:58:01-07:00',
                    email: 'test@example.com',
                    expiration: '2020-07-31T17:00:00-07:00',
                    firstLogin: false,
                    homePath: '/',
                    modified: '2020-07-27T14:58:01-07:00',
                    nickname: 'exavaultnickname',
                    onboarding: false,
                    permissions: {
                      changePassword: false,
                      delete: false,
                      deleteFormData: false,
                      download: true,
                      list: false,
                      modify: false,
                      notification: false,
                      share: false,
                      upload: true,
                      viewFormData: false,
                    },
                    role: 'user',
                    status: 1,
                    timeZone: 'America/Los_Angeles',
                    username: 'exavaultuser',
                  },
                  id: 124449,
                  relationships: {
                    homeResource: { data: { id: 2536831, type: 'resource' } },
                    ownerAccount: { data: { id: 251, type: 'account' } },
                  },
                  type: 'user',
                },
                included: [],
                responseStatus: 201,
              },
              schema: resolver(UserResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    validator(
      'json',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the user'),
          v.metadata({ examples: ['testuser@example.com'] }),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when the user should expire, formatted in date-time.',
            ),
            v.metadata({ examples: ['2011-03-21 00:18:56'] }),
          ),
        ),
        homeResource: v.pipe(
          v.string(),
          v.description(
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
          ),
          v.metadata({ examples: ['/'] }),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the user will not be able to log in'),
            v.metadata({ examples: [true] }),
          ),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description("An optional nickname (e.g. 'David from Sales')."),
            v.metadata({ examples: ['testnickname'] }),
          ),
        ),
        onboarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        password: v.pipe(v.string(), v.description('Password for the user')),
        permissions: v.pipe(
          v.partial(
            v.object({
              changePassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              delete: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              deleteFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              download: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              modify: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              notification: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              share: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              upload: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              viewFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
          v.description(
            'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
          ),
        ),
        role: v.pipe(
          v.picklist(['user', 'admin']),
          v.description('The type of user to create, either **user** or **admin**.'),
          v.metadata({ examples: ['user'] }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          ),
          v.metadata({ examples: ['America/Los_Angeles'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          ),
          v.metadata({ examples: ['testuser'] }),
        ),
        welcomeEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description:
        'Get the details for a specific user. You can use the `include` parameter to also get the details of related records, such as the account or the home directory.\n\n**Notes:**\n\n- You must have [admin or master](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) access to use this.',
      operationId: 'getUserById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessTimestamp: '2020-07-27 19:32:45',
                    accountName: 'exavault',
                    created: '2020-07-24T07:51:12-07:00',
                    email: 'test@example.com',
                    expiration: null,
                    firstLogin: false,
                    homeDir: '/',
                    modified: '2020-07-24T07:51:13-07:00',
                    nickname: 'exavaultnickname',
                    onboarding: true,
                    permissions: {
                      changePassword: true,
                      delete: true,
                      deleteFormData: true,
                      download: true,
                      list: true,
                      modify: true,
                      notification: true,
                      share: true,
                      upload: true,
                      viewFormData: true,
                    },
                    role: 'master',
                    status: 1,
                    timeZone: 'America/Los_Angeles',
                    username: 'exavaultuser',
                  },
                  id: 124419,
                  relationships: {
                    homeResource: { data: { id: 2536831, type: 'resource' } },
                    ownerAccount: { data: { id: 251, type: 'account' } },
                  },
                  type: 'user',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(UserResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Get info for a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [2224] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(v.string(), v.metadata({ examples: ['homeResource,ownerAccount'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      description:
        "Delete a user from the account. Deleting a user does **NOT** delete any files from the account; it merely removes a user's access. Aternatively, locking a user via the [PATCH /users/{id}](#operation/updateUser) will keep the user in your account, but make it unable to log in. \n\nResources and shares owned by the deleted user will be owned by the master user after the deletion.\n\n**Notes:**\n \n- You must have [admin-level access](/docs/account/04-users/01-admin-users) to delete a user.\n- The primary owner of the account cannot be deleted.\n",
      operationId: 'deleteUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 200 },
              schema: resolver(EmptyResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Delete a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [2224] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ev-api-key': v.string(),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    describeRoute({
      description:
        'Updates the settings for the user. Note that the unique key for this API call is our internal ID, and _not_ the username, as the username can be changed.\n\nIn the request body, you should only send the parameters for values that you wish to change for the user.\n\n**Notes:**\n\n- You must have [admin or master](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) access to edit other users. If you have user-level access, you can only update your own user settings.\n- You cannot edit a master user with this method.',
      operationId: 'updateUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accessTimestamp: '0000-00-00 00:00:00',
                    accountName: 'exavault',
                    created: '2020-07-27T14:50:39-07:00',
                    email: 'test@example.com',
                    expiration: '2020-08-29T17:00:00-07:00',
                    firstLogin: false,
                    homeDir: '/',
                    modified: '2020-07-27T14:50:39-07:00',
                    nickname: 'exavaultnickname',
                    onboarding: false,
                    permissions: {
                      changePassword: false,
                      delete: false,
                      deleteFormData: false,
                      download: true,
                      list: false,
                      modify: false,
                      notification: false,
                      share: false,
                      upload: true,
                      viewFormData: false,
                    },
                    role: 'user',
                    status: 1,
                    timeZone: 'America/Los_Angeles',
                    username: 'exavaultuser',
                  },
                  id: 124447,
                  relationships: {
                    homeResource: { data: { id: 2536831, type: 'resource' } },
                    ownerAccount: { data: { id: 251, type: 'account' } },
                  },
                  type: 'user',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(UserResponseSchema),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Update a user',
      tags: ['Users'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [2224] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ev-api-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
        ),
        'ev-access-token': v.pipe(
          v.string(),
          v.metadata({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address for the user'),
            v.metadata({ examples: ['testuser@example.com'] }),
          ),
          expiration: v.pipe(
            v.string(),
            v.description('Optional timestamp when the user should expire.'),
            v.metadata({ examples: ['2011-03-21 00:18:56'] }),
          ),
          homeResource: v.pipe(
            v.string(),
            v.description(
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
            ),
            v.metadata({ examples: ['/'] }),
          ),
          locked: v.pipe(
            v.boolean(),
            v.description('If true, the user will be prevented from logging in'),
            v.metadata({ examples: [true] }),
          ),
          nickname: v.pipe(
            v.string(),
            v.description("An optional nickname (e.g. 'David from Sales')."),
            v.metadata({ examples: ['testnickname'] }),
          ),
          onboarding: v.pipe(
            v.boolean(),
            v.description(
              'Set this to **true** to enable extra help popups in the web file manager for this user.',
            ),
            v.metadata({ examples: [true] }),
          ),
          password: v.pipe(v.string(), v.description('New password for the user')),
          permissions: UserPermissionsSchema,
          role: v.pipe(
            v.picklist(['user', 'admin']),
            v.description(
              'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
            ),
            v.metadata({ examples: ['user'] }),
          ),
          timeZone: v.pipe(
            v.string(),
            v.description(
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            ),
            v.metadata({ examples: ['America/Los_Angeles'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            ),
            v.metadata({ examples: ['testuser'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
