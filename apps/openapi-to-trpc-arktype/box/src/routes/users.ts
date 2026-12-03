import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmailAliasSchema,
  EmailAliasesSchema,
  FolderFullSchema,
  GroupMembershipsSchema,
  SessionTerminationMessageSchema,
  TrackingCodeSchema,
  UserAvatarSchema,
  UserFullSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'filter_term?': 'string',
        'user_type?': "'all' | 'managed' | 'external'",
        'external_app_user_id?': 'string',
        'fields?': 'string[]',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'usemarker?': 'boolean',
        'marker?': 'string',
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the user.'),
        'login?': type('string').describe(
          'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
        ),
        'is_platform_access_only?': type('boolean').describe(
          'Specifies that the user is an app user.',
        ),
        'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role.'),
        'language?': type('string').describe(
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        ),
        'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
        'job_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s job title.'),
        'phone?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s phone number.'),
        'address?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user’s address.'),
        'space_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
          ),
        'tracking_codes?': type(TrackingCodeSchema)
          .array()
          .describe(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          ),
        'can_see_managed_users?': type('boolean').describe(
          'Whether the user can see other enterprise users in their\ncontact list.',
        ),
        'timezone?': type('string').describe("The user's timezone."),
        'is_external_collab_restricted?': type('boolean').describe(
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
        ),
        'is_exempt_from_device_limits?': type('boolean').describe(
          'Whether to exempt the user from enterprise device limits.',
        ),
        'is_exempt_from_login_verification?': type('boolean').describe(
          'Whether the user must use two-factor authentication.',
        ),
        'status?': type(
          "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
        ).describe("The user's account status."),
        'external_app_user_id?': type('string').describe(
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
        ),
      }),
    )
    .output(UserFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .input(type({ 'fields?': 'string[]' }))
    .output(UserFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersTerminateSessions: t.procedure
    .input(
      type({
        user_ids: type('string[]').describe('A list of user IDs.'),
        user_logins: type('string[]').describe('A list of user logins.'),
      }),
    )
    .output(SessionTerminationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ user_id: 'string', 'fields?': 'string[]' }))
    .output(UserFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      type({
        user_id: 'string',
        'fields?': 'string[]',
        'enterprise?': type('string | null').describe(
          'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
        ),
        'notify?': type('boolean').describe(
          'Whether the user should receive an email when they\nare rolled out of an enterprise.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the user.'),
        'login?': type('string').describe(
          "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
        ),
        'role?': type("'coadmin' | 'user'").describe('The user’s enterprise role.'),
        'language?': type('string').describe(
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
        ),
        'is_sync_enabled?': type('boolean').describe('Whether the user can use Box Sync.'),
        'job_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s job title.'),
        'phone?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The user’s phone number.'),
        'address?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The user’s address.'),
        'tracking_codes?': type(TrackingCodeSchema)
          .array()
          .describe(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          ),
        'can_see_managed_users?': type('boolean').describe(
          'Whether the user can see other enterprise users in their\ncontact list.',
        ),
        'timezone?': type('string').describe("The user's timezone."),
        'is_external_collab_restricted?': type('boolean').describe(
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
        ),
        'is_exempt_from_device_limits?': type('boolean').describe(
          'Whether to exempt the user from enterprise device limits.',
        ),
        'is_exempt_from_login_verification?': type('boolean').describe(
          'Whether the user must use two-factor authentication.',
        ),
        'is_password_reset_required?': type('boolean').describe(
          'Whether the user is required to reset their password.',
        ),
        'is_collaborated_content_available_when_owner_inactive?': type('boolean').describe(
          'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
        ),
        'status?': type(
          "'active' | 'inactive' | 'cannot_delete_edit' | 'cannot_delete_edit_upload'",
        ).describe("The user's account status."),
        'space_amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
          ),
        'notification_email?': type(
          type({
            'email?': type('string').describe('The email address to send the notifications to.'),
          }),
        )
          .or('null')
          .describe(
            "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
          ),
        'external_app_user_id?': type('string').describe(
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
        ),
      }),
    )
    .output(UserFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(type({ user_id: 'string', 'notify?': 'boolean', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdAvatar: t.procedure.input(type({ user_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdAvatar: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserAvatarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdAvatar: t.procedure.input(type({ user_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersUserIdFolders0: t.procedure
    .input(
      type({
        user_id: 'string',
        'fields?': 'string[]',
        'notify?': 'boolean',
        owned_by: type({
          id: type('string').describe('The ID of the user who the folder will be\ntransferred to.'),
        }).describe('The user who the folder will be transferred to.'),
      }),
    )
    .output(FolderFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdEmailAliases: t.procedure
    .input(type({ user_id: 'string' }))
    .output(EmailAliasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdEmailAliases: t.procedure
    .input(
      type({
        user_id: 'string',
        email: type('string').describe(
          'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
        ),
      }),
    )
    .output(EmailAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdEmailAliasesEmailAliasId: t.procedure
    .input(type({ user_id: 'string', email_alias_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMemberships: t.procedure
    .input(
      type({
        user_id: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GroupMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
