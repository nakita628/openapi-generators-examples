import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiV1LoginBody: t.Object({
    user: t.Optional(t.String({ example: 'myusername', description: 'Your user name or email.' })),
    password: t.Optional(t.String({ example: 'my$up3erP@ssw0rd', description: 'Your pasword.' })),
    resume: t.Optional(
      t.String({
        example: '9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq',
        description: 'Your previously issued `authToken`.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: '2246d10',
        description:
          'The 2FA code. It is required if your account has two-factor authentication enabled .',
      }),
    ),
  }),
  postApiV1LoginResponse200: t.Object({
    status: t.Optional(t.String()),
    data: t.Optional(
      t.Object({
        authToken: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        me: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            name: t.Optional(t.String()),
            emails: t.Optional(
              t.Array(
                t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
              ),
            ),
            status: t.Optional(t.String()),
            statusConnection: t.Optional(t.String()),
            username: t.Optional(t.String()),
            utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            active: t.Optional(t.Boolean()),
            roles: t.Optional(t.Array(t.String())),
            settings: t.Optional(t.Object({ preferences: t.Optional(t.Object({})) })),
            avatarUrl: t.Optional(t.String()),
          }),
        ),
      }),
    ),
  }),
  postApiV1LogoutHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1LogoutResponse200: t.Object({
    status: t.Optional(t.String()),
    data: t.Optional(t.Object({ message: t.Optional(t.String()) })),
  }),
  postApiV1LoginCodeRedeemBody: t.Object(
    {
      code: t.String({
        minLength: 64,
        maxLength: 64,
        example: '4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321',
        description: 'The one-time login code issued by the server-side OAuth flow.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1LoginCodeRedeemResponse200: t.Object({
    loginToken: t.String(),
    userId: t.String(),
    success: t.Boolean(),
  }),
  postApiV1LoginCodeRedeemResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1LoginCodeRedeemResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1MeHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1MeResponse200: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    emails: t.Optional(
      t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
    ),
    status: t.Optional(t.String()),
    statusConnection: t.Optional(t.String()),
    username: t.Optional(t.String()),
    utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    active: t.Optional(t.Boolean()),
    roles: t.Optional(t.Array(t.String())),
    settings: t.Optional(
      t.Object({
        preferences: t.Optional(
          t.Object({
            enableAutoAway: t.Optional(t.Boolean()),
            idleTimeoutLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            desktopNotificationDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            audioNotifications: t.Optional(t.String()),
            desktopNotifications: t.Optional(t.String()),
            mobileNotifications: t.Optional(t.String()),
            unreadAlert: t.Optional(t.Boolean()),
            useEmojis: t.Optional(t.Boolean()),
            convertAsciiEmoji: t.Optional(t.Boolean()),
            autoImageLoad: t.Optional(t.Boolean()),
            saveMobileBandwidth: t.Optional(t.Boolean()),
            collapseMediaByDefault: t.Optional(t.Boolean()),
            hideUsernames: t.Optional(t.Boolean()),
            hideRoles: t.Optional(t.Boolean()),
            hideFlexTab: t.Optional(t.Boolean()),
            hideAvatars: t.Optional(t.Boolean()),
            roomsListExhibitionMode: t.Optional(t.String()),
            sidebarViewMode: t.Optional(t.String()),
            sidebarHideAvatar: t.Optional(t.Boolean()),
            sidebarShowUnread: t.Optional(t.Boolean()),
            sidebarShowFavorites: t.Optional(t.Boolean()),
            sendOnEnter: t.Optional(t.String()),
            messageViewMode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            emailNotificationMode: t.Optional(t.String()),
            roomCounterSidebar: t.Optional(t.Boolean()),
            newRoomNotification: t.Optional(t.String()),
            newMessageNotification: t.Optional(t.String()),
            muteFocusedConversations: t.Optional(t.Boolean()),
            notificationsSoundVolume: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    customFields: t.Optional(t.Object({ twitter: t.Optional(t.String()) })),
    avatarUrl: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1Users2faEnableEmailHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
  }),
  postApiV1Users2faEnableEmailResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1Users2faEnableEmailResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1Users2faSendEmailCodeHeaders: t.Object({
    'x-auth-token': t.Optional(
      t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    ),
    'x-user-id': t.Optional(t.String({ example: 'rbAXPnMktTFbNpwtJ' })),
  }),
  postApiV1Users2faSendEmailCodeBody: t.Object({
    emailOrUsername: t.String({
      example: 'test@email.com',
      description: 'Enter the email or username.',
    }),
  }),
  postApiV1Users2faSendEmailCodeResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1Users2faSendEmailCodeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1Users2faSendEmailCodeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1Users2faDisableEmailHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
    'x-2fa-code': t.String(),
    'x-2fa-method': t.String(),
  }),
  postApiV1Users2faDisableEmailResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1Users2faDisableEmailResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersEnableTotpHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
    'x-2fa-code': t.String(),
    'x-2fa-method': t.String(),
  }),
  postApiV1UsersEnableTotpResponse200: t.Object(
    { secret: t.String(), url: t.String(), success: t.Boolean() },
    { additionalProperties: false },
  ),
  postApiV1UsersEnableTotpResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1UsersEnableTotpResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersValidateTotpHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
    'x-2fa-code': t.String(),
    'x-2fa-method': t.String(),
  }),
  postApiV1UsersValidateTotpBody: t.Object(
    {
      code: t.String({
        example: '482913',
        description: 'The code shown by the authenticator app for the account.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1UsersValidateTotpResponse200: t.Object(
    {
      codes: t.Array(t.String(), { description: 'The backup codes of the account.' }),
      success: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  postApiV1UsersValidateTotpResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersValidateTotpResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersDisableTotpHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
  }),
  postApiV1UsersDisableTotpBody: t.Object(
    {
      code: t.String({
        example: '482913',
        description: 'The code shown by the authenticator app for the account.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1UsersDisableTotpResponse200: t.Object(
    { disabled: t.Boolean(), success: t.Boolean() },
    { additionalProperties: false },
  ),
  postApiV1UsersDisableTotpResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersDisableTotpResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UsersRegenerateTotpCodesHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
  }),
  postApiV1UsersRegenerateTotpCodesBody: t.Object(
    {
      code: t.String({
        example: '482913',
        description: 'The code shown by the authenticator app for the account.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1UsersRegenerateTotpCodesResponse200: t.Object(
    {
      codes: t.Array(t.String(), { description: 'The new backup codes of the account.' }),
      success: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  postApiV1UsersRegenerateTotpCodesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UsersRegenerateTotpCodesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1UsersTotpCodesRemainingHeaders: t.Object({
    'x-auth-token': t.String({ example: 'RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f' }),
    'x-user-id': t.String({ example: 'rbAXPnMktTFbNpwtJ' }),
  }),
  getApiV1UsersTotpCodesRemainingResponse200: t.Object(
    { remaining: t.Number(), success: t.Boolean() },
    { additionalProperties: false },
  ),
  getApiV1UsersTotpCodesRemainingResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1UsersTotpCodesRemainingResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TwoFactorChallengesSendEmailCodeBody: t.Object(
    {
      challengeId: t.String({
        example: '8f4c2d1e9a7b6c5d3e2f1a0b',
        description: 'The ID of the pending two-factor challenge returned by the login flow.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1TwoFactorChallengesSendEmailCodeResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1TwoFactorChallengesSendEmailCodeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1TwoFactorChallengesVerifyChallengeBody: t.Object(
    {
      challengeId: t.String({
        example: '8f4c2d1e9a7b6c5d3e2f1a0b',
        description: 'The ID of the pending two-factor challenge returned by the login flow.',
      }),
      code: t.String({
        example: '482913',
        description: 'The two-factor code provided by the user for the challenge.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1TwoFactorChallengesVerifyChallengeResponse200: t.Object({
    loginToken: t.String(),
    userId: t.String(),
    success: t.Boolean(),
  }),
  postApiV1TwoFactorChallengesVerifyChallengeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
