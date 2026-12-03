import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XAuthTokenParamsSchema = v.string()
export const XUserIdParamsSchema = v.string()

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
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean() })),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}

export const getApiV1BannersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ platform: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({ banners: v.array(v.partial(v.object({}))), success: v.boolean() }),
  ),
})

export const getApiV1BannersHandler = defineHandler({
  query: v.object({ platform: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({ banners: v.array(v.partial(v.object({}))), success: v.boolean() }),
  ),
})

export const postApiV1BannersDismissHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    bannerId: v.pipe(
      v.string(),
      v.description('The banner ID that you want to dismiss.'),
      v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1PushGetHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          message: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              urls: v.array(v.partial(v.object({}))),
              mentions: v.array(v.partial(v.object({}))),
              channels: v.array(v.partial(v.object({}))),
              md: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                  }),
                ),
              ),
              _updatedAt: v.string(),
            }),
          ),
          notification: v.partial(
            v.object({
              from: v.string(),
              badge: v.pipe(v.number(), v.integer()),
              sound: v.string(),
              priority: v.pipe(v.number(), v.integer()),
              title: v.string(),
              text: v.string(),
              payload: v.partial(
                v.object({
                  host: v.string(),
                  messageId: v.string(),
                  notificationType: v.string(),
                  rid: v.string(),
                  sender: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  senderName: v.string(),
                  type: v.string(),
                  name: v.string(),
                }),
              ),
              userId: v.string(),
              notId: v.pipe(v.number(), v.integer()),
              gcm: v.partial(v.object({ style: v.string(), image: v.string() })),
              apn: v.partial(v.object({ category: v.string() })),
            }),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1PushTokenHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    id: v.optional(
      v.pipe(v.string(), v.description('Optional existing push token document ID to update.')),
    ),
    type: v.pipe(v.string(), v.description('The possible values are `apn` or `gcm`.')),
    value: v.pipe(v.string(), v.description('The token value.')),
    appName: v.pipe(
      v.string(),
      v.description('The name of the application to associate the token with.'),
    ),
    voipToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          tokenType: v.pipe(v.string(), v.description('The token type: `apn`, `gcm`, or `voip`.')),
          tokenValue: v.pipe(v.string(), v.description('The device token.')),
          appName: v.string(),
          userId: v.string(),
          enabled: v.boolean(),
          createdAt: v.string(),
          _updatedAt: v.string(),
          _id: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const deleteApiV1PushTokenHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.partial(v.object({ token: v.string() })),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1PushInfoHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      pushGatewayEnabled: v.boolean(),
      defaultPushGateway: v.boolean(),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1PushTestHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.object({
    tokensCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of devices to which the test notification was sent.'),
    ),
    message: v.pipe(v.string(), v.description('The translation key for the test result message.')),
    params: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('Values used to format the translated result message.'),
    ),
    success: v.boolean(),
  }),
})
