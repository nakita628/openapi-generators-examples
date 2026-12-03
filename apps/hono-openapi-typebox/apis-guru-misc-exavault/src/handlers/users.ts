import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  UserCollectionResponseSchema,
  UserPermissionsSchema,
  UserResponseSchema,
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
              schema: resolver(toStandardSchemaV1(UserCollectionResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          username: Type.Optional(Type.String()),
          homeResource: Type.Optional(Type.String()),
          nickname: Type.Optional(Type.String()),
          email: Type.Optional(Type.String({ examples: ['*@example.co'] })),
          role: Type.Optional(Type.String({ examples: ['use'] })),
          status: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String({ examples: ['homeDir,-modified'] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(UserResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String({
            format: 'email',
            description: 'Email address for the user',
            examples: ['testuser@example.com'],
          }),
          expiration: Type.Optional(
            Type.String({
              description:
                'Optional timestamp when the user should expire, formatted in date-time.',
              examples: ['2011-03-21 00:18:56'],
            }),
          ),
          homeResource: Type.String({
            description:
              "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
            examples: ['/'],
          }),
          locked: Type.Optional(
            Type.Boolean({
              description: 'If true, the user will not be able to log in',
              examples: [true],
            }),
          ),
          nickname: Type.Optional(
            Type.String({
              description: "An optional nickname (e.g. 'David from Sales').",
              examples: ['testnickname'],
            }),
          ),
          onboarding: Type.Optional(
            Type.Boolean({
              description:
                'Set this to **true** to enable extra help popups in the web file manager for this user.',
              examples: [true],
            }),
          ),
          password: Type.String({ description: 'Password for the user' }),
          permissions: Type.Object(
            {
              changePassword: Type.Optional(Type.Boolean({ examples: [true] })),
              delete: Type.Optional(Type.Boolean({ examples: [true] })),
              deleteFormData: Type.Optional(Type.Boolean({ examples: [true] })),
              download: Type.Optional(Type.Boolean({ examples: [true] })),
              list: Type.Optional(Type.Boolean({ examples: [true] })),
              modify: Type.Optional(Type.Boolean({ examples: [true] })),
              notification: Type.Optional(Type.Boolean({ examples: [true] })),
              share: Type.Optional(Type.Boolean({ examples: [true] })),
              upload: Type.Optional(Type.Boolean({ examples: [true] })),
              viewFormData: Type.Optional(Type.Boolean({ examples: [true] })),
            },
            {
              description:
                'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
            },
          ),
          role: Type.Union([Type.Literal('user'), Type.Literal('admin')], {
            description: 'The type of user to create, either **user** or **admin**.',
            examples: ['user'],
          }),
          timeZone: Type.String({
            description:
              "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
            examples: ['America/Los_Angeles'],
          }),
          username: Type.String({
            description:
              'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
            examples: ['testuser'],
          }),
          welcomeEmail: Type.Optional(
            Type.Boolean({
              description:
                'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
              examples: [true],
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(UserResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.String({ examples: ['homeResource,ownerAccount'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
          'ev-access-token': Type.String({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EmptyResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ev-api-key': Type.String(),
          'ev-access-token': Type.String({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(UserResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ev-api-key': Type.String({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
          'ev-access-token': Type.String({
            examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(
            Type.String({
              format: 'email',
              description: 'Email address for the user',
              examples: ['testuser@example.com'],
            }),
          ),
          expiration: Type.Optional(
            Type.String({
              description: 'Optional timestamp when the user should expire.',
              examples: ['2011-03-21 00:18:56'],
            }),
          ),
          homeResource: Type.Optional(
            Type.String({
              description:
                "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
              examples: ['/'],
            }),
          ),
          locked: Type.Optional(
            Type.Boolean({
              description: 'If true, the user will be prevented from logging in',
              examples: [true],
            }),
          ),
          nickname: Type.Optional(
            Type.String({
              description: "An optional nickname (e.g. 'David from Sales').",
              examples: ['testnickname'],
            }),
          ),
          onboarding: Type.Optional(
            Type.Boolean({
              description:
                'Set this to **true** to enable extra help popups in the web file manager for this user.',
              examples: [true],
            }),
          ),
          password: Type.Optional(Type.String({ description: 'New password for the user' })),
          permissions: Type.Optional(UserPermissionsSchema),
          role: Type.Optional(
            Type.Union([Type.Literal('user'), Type.Literal('admin')], {
              description:
                'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
              examples: ['user'],
            }),
          ),
          timeZone: Type.Optional(
            Type.String({
              description:
                "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
              examples: ['America/Los_Angeles'],
            }),
          ),
          username: Type.Optional(
            Type.String({
              description:
                'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
              examples: ['testuser'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
