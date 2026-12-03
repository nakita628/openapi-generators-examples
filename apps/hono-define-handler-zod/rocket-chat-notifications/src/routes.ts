import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XAuthTokenParamsSchema = z.string()
export const XUserIdParamsSchema = z.string()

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
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional() }),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}

export const getApiV1BannersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ platform: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    banners: z.array(z.object({})).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1BannersHandler = defineHandler({
  query: z.object({ platform: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    banners: z.array(z.object({})).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1BannersDismissHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    bannerId: z
      .string()
      .meta({
        description: 'The banner ID that you want to dismiss.',
        examples: ['ByehQjC44FwMeiLbX'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1PushGetHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    data: z
      .object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            md: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  value: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        notification: z
          .object({
            from: z.string().exactOptional(),
            badge: z.int().exactOptional(),
            sound: z.string().exactOptional(),
            priority: z.int().exactOptional(),
            title: z.string().exactOptional(),
            text: z.string().exactOptional(),
            payload: z
              .object({
                host: z.string().exactOptional(),
                messageId: z.string().exactOptional(),
                notificationType: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                sender: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                senderName: z.string().exactOptional(),
                type: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            userId: z.string().exactOptional(),
            notId: z.int().exactOptional(),
            gcm: z
              .object({ style: z.string().exactOptional(), image: z.string().exactOptional() })
              .exactOptional(),
            apn: z.object({ category: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1PushTokenHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    id: z
      .string()
      .meta({ description: 'Optional existing push token document ID to update.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The possible values are `apn` or `gcm`.' }),
    value: z.string().meta({ description: 'The token value.' }),
    appName: z
      .string()
      .meta({ description: 'The name of the application to associate the token with.' }),
    voipToken: z
      .string()
      .meta({
        description:
          'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
      })
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        tokenType: z
          .string()
          .meta({ description: 'The token type: `apn`, `gcm`, or `voip`.' })
          .exactOptional(),
        tokenValue: z.string().meta({ description: 'The device token.' }).exactOptional(),
        appName: z.string().exactOptional(),
        userId: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        createdAt: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const deleteApiV1PushTokenHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ token: z.string().exactOptional() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1PushInfoHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    pushGatewayEnabled: z.boolean().exactOptional(),
    defaultPushGateway: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1PushTestHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    tokensCount: z
      .int()
      .meta({ description: 'The number of devices to which the test notification was sent.' }),
    message: z.string().meta({ description: 'The translation key for the test result message.' }),
    params: z
      .array(z.int())
      .meta({ description: 'Values used to format the translated result message.' }),
    success: z.boolean(),
  }),
})
