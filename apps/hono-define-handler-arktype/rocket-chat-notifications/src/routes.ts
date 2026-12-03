import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XAuthTokenParamsSchema = type('string')
export const XUserIdParamsSchema = type('string')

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
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { 'Success Example': { value: { success: true } } },
    },
  },
}

export const getApiV1BannersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ platform: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'banners?': type(type({})).array(), 'success?': 'boolean' })['~standard'],
  },
})

export const getApiV1BannersHandler = defineHandler({
  query: { '~standard': type({ platform: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'banners?': type(type({})).array(), 'success?': 'boolean' })['~standard'],
  },
})

export const postApiV1BannersDismissHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      bannerId: type('string').describe('The banner ID that you want to dismiss.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1PushGetHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type({
        'message?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          '_updatedAt?': 'string',
        }),
        'notification?': type({
          'from?': 'string',
          'badge?': 'number.integer',
          'sound?': 'string',
          'priority?': 'number.integer',
          'title?': 'string',
          'text?': 'string',
          'payload?': type({
            'host?': 'string',
            'messageId?': 'string',
            'notificationType?': 'string',
            'rid?': 'string',
            'sender?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'senderName?': 'string',
            'type?': 'string',
            'name?': 'string',
          }),
          'userId?': 'string',
          'notId?': 'number.integer',
          'gcm?': type({ 'style?': 'string', 'image?': 'string' }),
          'apn?': type({ 'category?': 'string' }),
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1PushTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'id?': type('string').describe('Optional existing push token document ID to update.'),
      type: type('string').describe('The possible values are `apn` or `gcm`.'),
      value: type('string').describe('The token value.'),
      appName: type('string').describe('The name of the application to associate the token with.'),
      'voipToken?': type('string').describe(
        'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'tokenType?': type('string').describe('The token type: `apn`, `gcm`, or `voip`.'),
        'tokenValue?': type('string').describe('The device token.'),
        'appName?': 'string',
        'userId?': 'string',
        'enabled?': 'boolean',
        'createdAt?': 'string',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const deleteApiV1PushTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1PushInfoHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'pushGatewayEnabled?': 'boolean',
      'defaultPushGateway?': 'boolean',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1PushTestHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      tokensCount: type('number.integer').describe(
        'The number of devices to which the test notification was sent.',
      ),
      message: type('string').describe('The translation key for the test result message.'),
      params: type('number.integer[]').describe(
        'Values used to format the translated result message.',
      ),
      success: 'boolean',
    })['~standard'],
  },
})
