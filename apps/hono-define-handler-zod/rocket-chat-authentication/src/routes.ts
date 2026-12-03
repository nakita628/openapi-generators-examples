import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthTokenParamsSchema = z
  .string()
  .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })
export const AuthTokenNotRequiredParamsSchema = z
  .string()
  .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })
export const UserIdParamsSchema = z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] })
export const UserIdNotRequiredParamsSchema = z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] })

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional() }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1LoginHandler = defineHandler({
  json: z.object({
    user: z
      .string()
      .meta({ description: 'Your user name or email.', examples: ['myusername'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Your pasword.', examples: ['my$up3erP@ssw0rd'] })
      .exactOptional(),
    resume: z
      .string()
      .meta({
        description: 'Your previously issued `authToken`.',
        examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The 2FA code. It is required if your account has two-factor authentication enabled .',
        examples: ['2246d10'],
      })
      .exactOptional(),
  }),
  response: z.object({
    status: z.string().exactOptional(),
    data: z
      .object({
        authToken: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        me: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            emails: z
              .array(
                z.object({
                  address: z.string().exactOptional(),
                  verified: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            status: z.string().exactOptional(),
            statusConnection: z.string().exactOptional(),
            username: z.string().exactOptional(),
            utcOffset: z.int().exactOptional(),
            active: z.boolean().exactOptional(),
            roles: z.array(z.string()).exactOptional(),
            settings: z.object({ preferences: z.object({}).exactOptional() }).exactOptional(),
            avatarUrl: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApiV1LogoutHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    status: z.string().exactOptional(),
    data: z.object({ message: z.string().exactOptional() }).exactOptional(),
  }),
})

export const postApiV1LoginCodeRedeemHandler = defineHandler({
  json: z.strictObject({
    code: z
      .string()
      .length(64)
      .meta({
        description: 'The one-time login code issued by the server-side OAuth flow.',
        examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
      }),
  }),
  response: z.object({ loginToken: z.string(), userId: z.string(), success: z.boolean() }),
})

export const getApiV1MeHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    emails: z
      .array(
        z.object({ address: z.string().exactOptional(), verified: z.boolean().exactOptional() }),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
    statusConnection: z.string().exactOptional(),
    username: z.string().exactOptional(),
    utcOffset: z.int().exactOptional(),
    active: z.boolean().exactOptional(),
    roles: z.array(z.string()).exactOptional(),
    settings: z
      .object({
        preferences: z
          .object({
            enableAutoAway: z.boolean().exactOptional(),
            idleTimeoutLimit: z.int().exactOptional(),
            desktopNotificationDuration: z.int().exactOptional(),
            audioNotifications: z.string().exactOptional(),
            desktopNotifications: z.string().exactOptional(),
            mobileNotifications: z.string().exactOptional(),
            unreadAlert: z.boolean().exactOptional(),
            useEmojis: z.boolean().exactOptional(),
            convertAsciiEmoji: z.boolean().exactOptional(),
            autoImageLoad: z.boolean().exactOptional(),
            saveMobileBandwidth: z.boolean().exactOptional(),
            collapseMediaByDefault: z.boolean().exactOptional(),
            hideUsernames: z.boolean().exactOptional(),
            hideRoles: z.boolean().exactOptional(),
            hideFlexTab: z.boolean().exactOptional(),
            hideAvatars: z.boolean().exactOptional(),
            roomsListExhibitionMode: z.string().exactOptional(),
            sidebarViewMode: z.string().exactOptional(),
            sidebarHideAvatar: z.boolean().exactOptional(),
            sidebarShowUnread: z.boolean().exactOptional(),
            sidebarShowFavorites: z.boolean().exactOptional(),
            sendOnEnter: z.string().exactOptional(),
            messageViewMode: z.int().exactOptional(),
            emailNotificationMode: z.string().exactOptional(),
            roomCounterSidebar: z.boolean().exactOptional(),
            newRoomNotification: z.string().exactOptional(),
            newMessageNotification: z.string().exactOptional(),
            muteFocusedConversations: z.boolean().exactOptional(),
            notificationsSoundVolume: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    customFields: z.object({ twitter: z.string().exactOptional() }).exactOptional(),
    avatarUrl: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1Users2faEnableEmailHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1Users2faSendEmailCodeHandler = defineHandler({
  header: z.object({
    'x-auth-token': z
      .string()
      .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })
      .exactOptional(),
    'x-user-id': z
      .string()
      .meta({ examples: ['rbAXPnMktTFbNpwtJ'] })
      .exactOptional(),
  }),
  json: z.object({
    emailOrUsername: z
      .string()
      .meta({ description: 'Enter the email or username.', examples: ['test@email.com'] }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1Users2faDisableEmailHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
    'x-2fa-code': z.string(),
    'x-2fa-method': z.string(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1UsersEnableTotpHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
    'x-2fa-code': z.string(),
    'x-2fa-method': z.string(),
  }),
  response: z.strictObject({ secret: z.string(), url: z.string(), success: z.boolean() }),
})

export const postApiV1UsersValidateTotpHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
    'x-2fa-code': z.string(),
    'x-2fa-method': z.string(),
  }),
  json: z.strictObject({
    code: z
      .string()
      .meta({
        description: 'The code shown by the authenticator app for the account.',
        examples: ['482913'],
      }),
  }),
  response: z.strictObject({
    codes: z.array(z.string()).meta({ description: 'The backup codes of the account.' }),
    success: z.boolean(),
  }),
})

export const postApiV1UsersDisableTotpHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
  }),
  json: z.strictObject({
    code: z
      .string()
      .meta({
        description: 'The code shown by the authenticator app for the account.',
        examples: ['482913'],
      }),
  }),
  response: z.strictObject({ disabled: z.boolean(), success: z.boolean() }),
})

export const postApiV1UsersRegenerateTotpCodesHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
  }),
  json: z.strictObject({
    code: z
      .string()
      .meta({
        description: 'The code shown by the authenticator app for the account.',
        examples: ['482913'],
      }),
  }),
  response: z.strictObject({
    codes: z.array(z.string()).meta({ description: 'The new backup codes of the account.' }),
    success: z.boolean(),
  }),
})

export const getApiV1UsersTotpCodesRemainingHandler = defineHandler({
  header: z.object({
    'x-auth-token': z.string().meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
    'x-user-id': z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] }),
  }),
  response: z.strictObject({ remaining: z.number(), success: z.boolean() }),
})

export const postApiV1TwoFactorChallengesSendEmailCodeHandler = defineHandler({
  json: z.strictObject({
    challengeId: z
      .string()
      .meta({
        description: 'The ID of the pending two-factor challenge returned by the login flow.',
        examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1TwoFactorChallengesVerifyChallengeHandler = defineHandler({
  json: z.strictObject({
    challengeId: z
      .string()
      .meta({
        description: 'The ID of the pending two-factor challenge returned by the login flow.',
        examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
      }),
    code: z
      .string()
      .meta({
        description: 'The two-factor code provided by the user for the challenge.',
        examples: ['482913'],
      }),
  }),
  response: z.object({ loginToken: z.string(), userId: z.string(), success: z.boolean() }),
})
