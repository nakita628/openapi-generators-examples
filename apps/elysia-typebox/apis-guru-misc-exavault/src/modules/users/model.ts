import { t, type UnwrapSchema } from 'elysia'
import { UserPermissionsSchema } from '../../components/schemas'

export const UsersModel = {
  listUsersQuery: t.Object({
    username: t.Optional(t.String()),
    homeResource: t.Optional(t.String()),
    nickname: t.Optional(t.String()),
    email: t.Optional(t.String({ example: '*@example.co' })),
    role: t.Optional(t.String({ example: 'use' })),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String({ example: 'homeDir,-modified' })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    include: t.Optional(t.String()),
  }),
  listUsersHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addUserHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addUserBody: t.Object(
    {
      email: t.String({
        format: 'email',
        example: 'testuser@example.com',
        description: 'Email address for the user',
      }),
      expiration: t.Optional(
        t.String({
          example: '2011-03-21 00:18:56',
          description: 'Optional timestamp when the user should expire, formatted in date-time.',
        }),
      ),
      homeResource: t.String({
        example: '/',
        description:
          "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
      }),
      locked: t.Optional(
        t.Boolean({ example: true, description: 'If true, the user will not be able to log in' }),
      ),
      nickname: t.Optional(
        t.String({
          example: 'testnickname',
          description: "An optional nickname (e.g. 'David from Sales').",
        }),
      ),
      onboarding: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Set this to **true** to enable extra help popups in the web file manager for this user.',
        }),
      ),
      password: t.String({ description: 'Password for the user' }),
      permissions: t.Object(
        {
          changePassword: t.Optional(t.Boolean({ example: true })),
          delete: t.Optional(t.Boolean({ example: true })),
          deleteFormData: t.Optional(t.Boolean({ example: true })),
          download: t.Optional(t.Boolean({ example: true })),
          list: t.Optional(t.Boolean({ example: true })),
          modify: t.Optional(t.Boolean({ example: true })),
          notification: t.Optional(t.Boolean({ example: true })),
          share: t.Optional(t.Boolean({ example: true })),
          upload: t.Optional(t.Boolean({ example: true })),
          viewFormData: t.Optional(t.Boolean({ example: true })),
        },
        {
          description:
            'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
        },
      ),
      role: t.UnionEnum(['user', 'admin'], {
        example: 'user',
        description: 'The type of user to create, either **user** or **admin**.',
        default: undefined,
      }),
      timeZone: t.String({
        example: 'America/Los_Angeles',
        description:
          "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
      }),
      username: t.String({
        example: 'testuser',
        description:
          'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
      }),
      welcomeEmail: t.Optional(
        t.Boolean({
          example: true,
          description:
            'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
        }),
      ),
    },
    { title: 'AddUserRequestBody' },
  ),
  getUserByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 2224 }),
  }),
  getUserByIdQuery: t.Object({
    include: t.Optional(t.String({ example: 'homeResource,ownerAccount' })),
  }),
  getUserByIdHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  deleteUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 2224 }),
  }),
  deleteUserHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  updateUserParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 2224 }),
  }),
  updateUserHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  updateUserBody: t.Object(
    {
      email: t.Optional(
        t.String({
          format: 'email',
          example: 'testuser@example.com',
          description: 'Email address for the user',
        }),
      ),
      expiration: t.Optional(
        t.String({
          example: '2011-03-21 00:18:56',
          description: 'Optional timestamp when the user should expire.',
        }),
      ),
      homeResource: t.Optional(
        t.String({
          example: '/',
          description:
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
        }),
      ),
      locked: t.Optional(
        t.Boolean({
          example: true,
          description: 'If true, the user will be prevented from logging in',
        }),
      ),
      nickname: t.Optional(
        t.String({
          example: 'testnickname',
          description: "An optional nickname (e.g. 'David from Sales').",
        }),
      ),
      onboarding: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Set this to **true** to enable extra help popups in the web file manager for this user.',
        }),
      ),
      password: t.Optional(t.String({ description: 'New password for the user' })),
      permissions: t.Optional(UserPermissionsSchema),
      role: t.Optional(
        t.UnionEnum(['user', 'admin'], {
          example: 'user',
          description:
            'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
          default: undefined,
        }),
      ),
      timeZone: t.Optional(
        t.String({
          example: 'America/Los_Angeles',
          description:
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
        }),
      ),
      username: t.Optional(
        t.String({
          example: 'testuser',
          description:
            'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
        }),
      ),
    },
    { title: 'UpdateUserRequestBody' },
  ),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
