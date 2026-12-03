import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthTokenParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
)
export const AuthTokenNotRequiredParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
)
export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
)
export const UserIdNotRequiredParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] }),
)

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean(), error: v.string() })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1LoginHandler = defineHandler({
  json: v.partial(
    v.object({
      user: v.pipe(
        v.string(),
        v.description('Your user name or email.'),
        v.metadata({ examples: ['myusername'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('Your pasword.'),
        v.metadata({ examples: ['my$up3erP@ssw0rd'] }),
      ),
      resume: v.pipe(
        v.string(),
        v.description('Your previously issued `authToken`.'),
        v.metadata({ examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description(
          'The 2FA code. It is required if your account has two-factor authentication enabled .',
        ),
        v.metadata({ examples: ['2246d10'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      status: v.string(),
      data: v.partial(
        v.object({
          authToken: v.string(),
          userId: v.string(),
          me: v.partial(
            v.object({
              _id: v.string(),
              name: v.string(),
              emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
              status: v.string(),
              statusConnection: v.string(),
              username: v.string(),
              utcOffset: v.pipe(v.number(), v.integer()),
              active: v.boolean(),
              roles: v.array(v.string()),
              settings: v.partial(v.object({ preferences: v.object({}) })),
              avatarUrl: v.string(),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postApiV1LogoutHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({ status: v.string(), data: v.partial(v.object({ message: v.string() })) }),
  ),
})

export const postApiV1LoginCodeRedeemHandler = defineHandler({
  json: v.strictObject({
    code: v.pipe(
      v.pipe(v.string(), v.codePoints(64)),
      v.description('The one-time login code issued by the server-side OAuth flow.'),
      v.metadata({
        examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
      }),
    ),
  }),
  response: v.object({ loginToken: v.string(), userId: v.string(), success: v.boolean() }),
})

export const getApiV1MeHandler = defineHandler({
  header: v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() }),
  response: v.partial(
    v.object({
      _id: v.string(),
      name: v.string(),
      emails: v.array(v.partial(v.object({ address: v.string(), verified: v.boolean() }))),
      status: v.string(),
      statusConnection: v.string(),
      username: v.string(),
      utcOffset: v.pipe(v.number(), v.integer()),
      active: v.boolean(),
      roles: v.array(v.string()),
      settings: v.partial(
        v.object({
          preferences: v.partial(
            v.object({
              enableAutoAway: v.boolean(),
              idleTimeoutLimit: v.pipe(v.number(), v.integer()),
              desktopNotificationDuration: v.pipe(v.number(), v.integer()),
              audioNotifications: v.string(),
              desktopNotifications: v.string(),
              mobileNotifications: v.string(),
              unreadAlert: v.boolean(),
              useEmojis: v.boolean(),
              convertAsciiEmoji: v.boolean(),
              autoImageLoad: v.boolean(),
              saveMobileBandwidth: v.boolean(),
              collapseMediaByDefault: v.boolean(),
              hideUsernames: v.boolean(),
              hideRoles: v.boolean(),
              hideFlexTab: v.boolean(),
              hideAvatars: v.boolean(),
              roomsListExhibitionMode: v.string(),
              sidebarViewMode: v.string(),
              sidebarHideAvatar: v.boolean(),
              sidebarShowUnread: v.boolean(),
              sidebarShowFavorites: v.boolean(),
              sendOnEnter: v.string(),
              messageViewMode: v.pipe(v.number(), v.integer()),
              emailNotificationMode: v.string(),
              roomCounterSidebar: v.boolean(),
              newRoomNotification: v.string(),
              newMessageNotification: v.string(),
              muteFocusedConversations: v.boolean(),
              notificationsSoundVolume: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
      customFields: v.partial(v.object({ twitter: v.string() })),
      avatarUrl: v.string(),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1Users2faEnableEmailHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1Users2faSendEmailCodeHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-auth-token': v.pipe(
        v.string(),
        v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
      ),
      'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
    }),
  ),
  json: v.object({
    emailOrUsername: v.pipe(
      v.string(),
      v.description('Enter the email or username.'),
      v.metadata({ examples: ['test@email.com'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1Users2faDisableEmailHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
    'x-2fa-code': v.string(),
    'x-2fa-method': v.string(),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1UsersEnableTotpHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
    'x-2fa-code': v.string(),
    'x-2fa-method': v.string(),
  }),
  response: v.strictObject({ secret: v.string(), url: v.string(), success: v.boolean() }),
})

export const postApiV1UsersValidateTotpHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
    'x-2fa-code': v.string(),
    'x-2fa-method': v.string(),
  }),
  json: v.strictObject({
    code: v.pipe(
      v.string(),
      v.description('The code shown by the authenticator app for the account.'),
      v.metadata({ examples: ['482913'] }),
    ),
  }),
  response: v.strictObject({
    codes: v.pipe(v.array(v.string()), v.description('The backup codes of the account.')),
    success: v.boolean(),
  }),
})

export const postApiV1UsersDisableTotpHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
  }),
  json: v.strictObject({
    code: v.pipe(
      v.string(),
      v.description('The code shown by the authenticator app for the account.'),
      v.metadata({ examples: ['482913'] }),
    ),
  }),
  response: v.strictObject({ disabled: v.boolean(), success: v.boolean() }),
})

export const postApiV1UsersRegenerateTotpCodesHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
  }),
  json: v.strictObject({
    code: v.pipe(
      v.string(),
      v.description('The code shown by the authenticator app for the account.'),
      v.metadata({ examples: ['482913'] }),
    ),
  }),
  response: v.strictObject({
    codes: v.pipe(v.array(v.string()), v.description('The new backup codes of the account.')),
    success: v.boolean(),
  }),
})

export const getApiV1UsersTotpCodesRemainingHandler = defineHandler({
  header: v.object({
    'x-auth-token': v.pipe(
      v.string(),
      v.metadata({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    ),
    'x-user-id': v.pipe(v.string(), v.metadata({ examples: ['rbAXPnMktTFbNpwtJ'] })),
  }),
  response: v.strictObject({ remaining: v.number(), success: v.boolean() }),
})

export const postApiV1TwoFactorChallengesSendEmailCodeHandler = defineHandler({
  json: v.strictObject({
    challengeId: v.pipe(
      v.string(),
      v.description('The ID of the pending two-factor challenge returned by the login flow.'),
      v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1TwoFactorChallengesVerifyChallengeHandler = defineHandler({
  json: v.strictObject({
    challengeId: v.pipe(
      v.string(),
      v.description('The ID of the pending two-factor challenge returned by the login flow.'),
      v.metadata({ examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description('The two-factor code provided by the user for the challenge.'),
      v.metadata({ examples: ['482913'] }),
    ),
  }),
  response: v.object({ loginToken: v.string(), userId: v.string(), success: v.boolean() }),
})
