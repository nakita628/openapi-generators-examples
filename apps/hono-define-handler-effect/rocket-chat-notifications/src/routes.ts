import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const XAuthTokenParamsSchema = Schema.String
export const XUserIdParamsSchema = Schema.String

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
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
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}

export const getApiV1BannersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      banners: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1BannersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      banners: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1BannersDismissHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bannerId: Schema.String.annotate({
        description: 'The banner ID that you want to dismiss.',
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1PushGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
          notification: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(Schema.String),
              badge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sound: Schema.optionalKey(Schema.String),
              priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              title: Schema.optionalKey(Schema.String),
              text: Schema.optionalKey(Schema.String),
              payload: Schema.optionalKey(
                Schema.Struct({
                  host: Schema.optionalKey(Schema.String),
                  messageId: Schema.optionalKey(Schema.String),
                  notificationType: Schema.optionalKey(Schema.String),
                  rid: Schema.optionalKey(Schema.String),
                  sender: Schema.optionalKey(
                    Schema.Struct({
                      _id: Schema.optionalKey(Schema.String),
                      username: Schema.optionalKey(Schema.String),
                      name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  senderName: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              userId: Schema.optionalKey(Schema.String),
              notId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              gcm: Schema.optionalKey(
                Schema.Struct({
                  style: Schema.optionalKey(Schema.String),
                  image: Schema.optionalKey(Schema.String),
                }),
              ),
              apn: Schema.optionalKey(
                Schema.Struct({ category: Schema.optionalKey(Schema.String) }),
              ),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1PushTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional existing push token document ID to update.',
        }),
      ),
      type: Schema.String.annotate({ description: 'The possible values are `apn` or `gcm`.' }),
      value: Schema.String.annotate({ description: 'The token value.' }),
      appName: Schema.String.annotate({
        description: 'The name of the application to associate the token with.',
      }),
      voipToken: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          tokenType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The token type: `apn`, `gcm`, or `voip`.' }),
          ),
          tokenValue: Schema.optionalKey(
            Schema.String.annotate({ description: 'The device token.' }),
          ),
          appName: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          createdAt: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const deleteApiV1PushTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1PushInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      pushGatewayEnabled: Schema.optionalKey(Schema.Boolean),
      defaultPushGateway: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1PushTestHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokensCount: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of devices to which the test notification was sent.',
      }),
      message: Schema.String.annotate({
        description: 'The translation key for the test result message.',
      }),
      params: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Values used to format the translated result message.',
      }),
      success: Schema.Boolean,
    }),
  ),
})
