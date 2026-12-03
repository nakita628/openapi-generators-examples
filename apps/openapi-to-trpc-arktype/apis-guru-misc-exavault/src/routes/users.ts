import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  UserCollectionResponseSchema,
  UserPermissionsSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'username?': 'string',
        'homeResource?': 'string',
        'nickname?': 'string',
        'email?': 'string',
        'role?': 'string',
        'status?': 'number.integer',
        'search?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include?': 'string',
      }),
    )
    .output(UserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        email: type('string.email').describe('Email address for the user'),
        'expiration?': type('string').describe(
          'Optional timestamp when the user should expire, formatted in date-time.',
        ),
        homeResource: type('string').describe(
          "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
        ),
        'locked?': type('boolean').describe('If true, the user will not be able to log in'),
        'nickname?': type('string').describe("An optional nickname (e.g. 'David from Sales')."),
        'onboarding?': type('boolean').describe(
          'Set this to **true** to enable extra help popups in the web file manager for this user.',
        ),
        password: type('string').describe('Password for the user'),
        permissions: type({
          'changePassword?': 'boolean',
          'delete?': 'boolean',
          'deleteFormData?': 'boolean',
          'download?': 'boolean',
          'list?': 'boolean',
          'modify?': 'boolean',
          'notification?': 'boolean',
          'share?': 'boolean',
          'upload?': 'boolean',
          'viewFormData?': 'boolean',
        }).describe(
          'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
        ),
        role: type("'user' | 'admin'").describe(
          'The type of user to create, either **user** or **admin**.',
        ),
        timeZone: type('string').describe(
          "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
        ),
        username: type('string').describe(
          'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
        ),
        'welcomeEmail?': type('boolean').describe(
          'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include?': 'string',
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'email?': type('string.email').describe('Email address for the user'),
        'expiration?': type('string').describe('Optional timestamp when the user should expire.'),
        'homeResource?': type('string').describe(
          "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
        ),
        'locked?': type('boolean').describe('If true, the user will be prevented from logging in'),
        'nickname?': type('string').describe("An optional nickname (e.g. 'David from Sales')."),
        'onboarding?': type('boolean').describe(
          'Set this to **true** to enable extra help popups in the web file manager for this user.',
        ),
        'password?': type('string').describe('New password for the user'),
        'permissions?': UserPermissionsSchema,
        'role?': type("'user' | 'admin'").describe(
          'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
        ),
        'timeZone?': type('string').describe(
          "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
        ),
        'username?': type('string').describe(
          'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
