import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthTokenParamsSchema = type('string')
export const AuthTokenNotRequiredParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const UserIdNotRequiredParamsSchema = type('string')

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1LoginHandler = defineHandler({
  json: {
    '~standard': type({
      'user?': type('string').describe('Your user name or email.'),
      'password?': type('string').describe('Your pasword.'),
      'resume?': type('string').describe('Your previously issued `authToken`.'),
      'code?': type('string').describe(
        'The 2FA code. It is required if your account has two-factor authentication enabled .',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiV1LogoutHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status?': 'string', 'data?': type({ 'message?': 'string' }) })[
      '~standard'
    ],
  },
})

export const postApiV1LoginCodeRedeemHandler = defineHandler({
  json: {
    '~standard': type({
      code: type('string')
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
        .describe('The one-time login code issued by the server-side OAuth flow.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ loginToken: 'string', userId: 'string', success: 'boolean' })['~standard'],
  },
})

export const getApiV1MeHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiV1Users2faEnableEmailHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1Users2faSendEmailCodeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token?': 'string', 'x-user-id?': 'string' })['~standard'] },
  json: {
    '~standard': type({ emailOrUsername: type('string').describe('Enter the email or username.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1Users2faDisableEmailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code': 'string',
      'x-2fa-method': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UsersEnableTotpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code': 'string',
      'x-2fa-method': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({ secret: 'string', url: 'string', success: 'boolean', '+': 'reject' })[
      '~standard'
    ],
  },
})

export const postApiV1UsersValidateTotpHandler = defineHandler({
  header: {
    '~standard': type({
      'x-auth-token': 'string',
      'x-user-id': 'string',
      'x-2fa-code': 'string',
      'x-2fa-method': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      code: type('string').describe('The code shown by the authenticator app for the account.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      codes: type('string[]').describe('The backup codes of the account.'),
      success: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const postApiV1UsersDisableTotpHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      code: type('string').describe('The code shown by the authenticator app for the account.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ disabled: 'boolean', success: 'boolean', '+': 'reject' })['~standard'],
  },
})

export const postApiV1UsersRegenerateTotpCodesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      code: type('string').describe('The code shown by the authenticator app for the account.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      codes: type('string[]').describe('The new backup codes of the account.'),
      success: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const getApiV1UsersTotpCodesRemainingHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ remaining: 'number', success: 'boolean', '+': 'reject' })['~standard'],
  },
})

export const postApiV1TwoFactorChallengesSendEmailCodeHandler = defineHandler({
  json: {
    '~standard': type({
      challengeId: type('string').describe(
        'The ID of the pending two-factor challenge returned by the login flow.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1TwoFactorChallengesVerifyChallengeHandler = defineHandler({
  json: {
    '~standard': type({
      challengeId: type('string').describe(
        'The ID of the pending two-factor challenge returned by the login flow.',
      ),
      code: type('string').describe('The two-factor code provided by the user for the challenge.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ loginToken: 'string', userId: 'string', success: 'boolean' })['~standard'],
  },
})
