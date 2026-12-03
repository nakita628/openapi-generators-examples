import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1BannersIdParams: t.Object({ id: t.String() }),
  getApiV1BannersIdQuery: t.Object({ platform: t.String() }),
  getApiV1BannersIdHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1BannersIdResponse200: t.Object({
    banners: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1BannersIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1BannersIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1BannersQuery: t.Object({ platform: t.String() }),
  getApiV1BannersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1BannersResponse200: t.Object({
    banners: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1BannersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1BannersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1BannersDismissHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1BannersDismissBody: t.Object({
    bannerId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: 'The banner ID that you want to dismiss.',
    }),
  }),
  postApiV1BannersDismissResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1BannersDismissResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1BannersDismissResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1PushGetQuery: t.Object({ id: t.String() }),
  getApiV1PushGetHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1PushGetResponse200: t.Object({
    data: t.Optional(
      t.Object({
        message: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
            _updatedAt: t.Optional(t.String()),
          }),
        ),
        notification: t.Optional(
          t.Object({
            from: t.Optional(t.String()),
            badge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            sound: t.Optional(t.String()),
            priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            title: t.Optional(t.String()),
            text: t.Optional(t.String()),
            payload: t.Optional(
              t.Object({
                host: t.Optional(t.String()),
                messageId: t.Optional(t.String()),
                notificationType: t.Optional(t.String()),
                rid: t.Optional(t.String()),
                sender: t.Optional(
                  t.Object({
                    _id: t.Optional(t.String()),
                    username: t.Optional(t.String()),
                    name: t.Optional(t.String()),
                  }),
                ),
                senderName: t.Optional(t.String()),
                type: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            userId: t.Optional(t.String()),
            notId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            gcm: t.Optional(
              t.Object({ style: t.Optional(t.String()), image: t.Optional(t.String()) }),
            ),
            apn: t.Optional(t.Object({ category: t.Optional(t.String()) })),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1PushGetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1PushGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1PushTokenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1PushTokenBody: t.Object({
    id: t.Optional(
      t.String({ description: 'Optional existing push token document ID to update.' }),
    ),
    type: t.String({ description: 'The possible values are `apn` or `gcm`.' }),
    value: t.String({ description: 'The token value.' }),
    appName: t.String({ description: 'The name of the application to associate the token with.' }),
    voipToken: t.Optional(
      t.String({
        description:
          'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
      }),
    ),
  }),
  postApiV1PushTokenResponse200: t.Object({
    result: t.Optional(
      t.Object({
        tokenType: t.Optional(
          t.String({ description: 'The token type: `apn`, `gcm`, or `voip`.' }),
        ),
        tokenValue: t.Optional(t.String({ description: 'The device token.' })),
        appName: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        enabled: t.Optional(t.Boolean()),
        createdAt: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1PushTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1PushTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1PushTokenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  deleteApiV1PushTokenBody: t.Object({ token: t.Optional(t.String()) }),
  deleteApiV1PushTokenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1PushTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  deleteApiV1PushTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1PushInfoHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1PushInfoResponse200: t.Object({
    pushGatewayEnabled: t.Optional(t.Boolean()),
    defaultPushGateway: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1PushInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1PushTestHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1PushTestResponse200: t.Object({
    tokensCount: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of devices to which the test notification was sent.',
    }),
    message: t.String({ description: 'The translation key for the test result message.' }),
    params: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Values used to format the translated result message.',
    }),
    success: t.Boolean(),
  }),
  postApiV1PushTestResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
