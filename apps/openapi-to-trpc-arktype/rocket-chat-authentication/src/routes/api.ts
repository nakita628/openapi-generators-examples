import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1Login: t.procedure
    .input(
      type({
        'user?': type('string').describe('Your user name or email.'),
        'password?': type('string').describe('Your pasword.'),
        'resume?': type('string').describe('Your previously issued `authToken`.'),
        'code?': type('string').describe(
          'The 2FA code. It is required if your account has two-factor authentication enabled .',
        ),
      }),
    )
    .output(
      type({
        'status?': 'string',
        'data?': type({
          'authToken?': 'string',
          'userId?': 'string',
          'me?': type({
            '_id?': 'string',
            'name?': 'string',
            'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
            'status?': 'string',
            'statusConnection?': 'string',
            'username?': 'string',
            'utcOffset?': 'number.integer',
            'active?': 'boolean',
            'roles?': 'string[]',
            'settings?': type({ 'preferences?': type({}) }),
            'avatarUrl?': 'string',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Logout: t.procedure
    .output(type({ 'status?': 'string', 'data?': type({ 'message?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1LoginCodeRedeem: t.procedure
    .input(
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
          .describe('The one-time login code issued by the server-side OAuth flow.'),
        '+': 'reject',
      }),
    )
    .output(type({ loginToken: 'string', userId: 'string', success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Me: t.procedure
    .output(
      type({
        '_id?': 'string',
        'name?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'status?': 'string',
        'statusConnection?': 'string',
        'username?': 'string',
        'utcOffset?': 'number.integer',
        'active?': 'boolean',
        'roles?': 'string[]',
        'settings?': type({
          'preferences?': type({
            'enableAutoAway?': 'boolean',
            'idleTimeoutLimit?': 'number.integer',
            'desktopNotificationDuration?': 'number.integer',
            'audioNotifications?': 'string',
            'desktopNotifications?': 'string',
            'mobileNotifications?': 'string',
            'unreadAlert?': 'boolean',
            'useEmojis?': 'boolean',
            'convertAsciiEmoji?': 'boolean',
            'autoImageLoad?': 'boolean',
            'saveMobileBandwidth?': 'boolean',
            'collapseMediaByDefault?': 'boolean',
            'hideUsernames?': 'boolean',
            'hideRoles?': 'boolean',
            'hideFlexTab?': 'boolean',
            'hideAvatars?': 'boolean',
            'roomsListExhibitionMode?': 'string',
            'sidebarViewMode?': 'string',
            'sidebarHideAvatar?': 'boolean',
            'sidebarShowUnread?': 'boolean',
            'sidebarShowFavorites?': 'boolean',
            'sendOnEnter?': 'string',
            'messageViewMode?': 'number.integer',
            'emailNotificationMode?': 'string',
            'roomCounterSidebar?': 'boolean',
            'newRoomNotification?': 'string',
            'newMessageNotification?': 'string',
            'muteFocusedConversations?': 'boolean',
            'notificationsSoundVolume?': 'number.integer',
          }),
        }),
        'customFields?': type({ 'twitter?': 'string' }),
        'avatarUrl?': 'string',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faEnableEmail: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Users2faSendEmailCode: t.procedure
    .input(type({ emailOrUsername: type('string').describe('Enter the email or username.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users2faDisableEmail: t.procedure
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersEnableTotp: t.procedure
    .output(type({ secret: 'string', url: 'string', success: 'boolean', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersValidateTotp: t.procedure
    .input(
      type({
        code: type('string').describe('The code shown by the authenticator app for the account.'),
        '+': 'reject',
      }),
    )
    .output(
      type({
        codes: type('string[]').describe('The backup codes of the account.'),
        success: 'boolean',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersDisableTotp: t.procedure
    .input(
      type({
        code: type('string').describe('The code shown by the authenticator app for the account.'),
        '+': 'reject',
      }),
    )
    .output(type({ disabled: 'boolean', success: 'boolean', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegenerateTotpCodes: t.procedure
    .input(
      type({
        code: type('string').describe('The code shown by the authenticator app for the account.'),
        '+': 'reject',
      }),
    )
    .output(
      type({
        codes: type('string[]').describe('The new backup codes of the account.'),
        success: 'boolean',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersTotpCodesRemaining: t.procedure
    .output(type({ remaining: 'number', success: 'boolean', '+': 'reject' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TwoFactorChallengesSendEmailCode: t.procedure
    .input(
      type({
        challengeId: type('string').describe(
          'The ID of the pending two-factor challenge returned by the login flow.',
        ),
        '+': 'reject',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TwoFactorChallengesVerifyChallenge: t.procedure
    .input(
      type({
        challengeId: type('string').describe(
          'The ID of the pending two-factor challenge returned by the login flow.',
        ),
        code: type('string').describe(
          'The two-factor code provided by the user for the challenge.',
        ),
        '+': 'reject',
      }),
    )
    .output(type({ loginToken: 'string', userId: 'string', success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
