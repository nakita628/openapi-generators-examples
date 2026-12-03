import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BannersId: t.procedure
    .input(type({ id: 'string', platform: 'string' }))
    .output(type({ 'banners?': type(type({})).array(), 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Banners: t.procedure
    .input(type({ platform: 'string' }))
    .output(type({ 'banners?': type(type({})).array(), 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BannersDismiss: t.procedure
    .input(type({ bannerId: type('string').describe('The banner ID that you want to dismiss.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PushGet: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushToken: t.procedure
    .input(
      type({
        'id?': type('string').describe('Optional existing push token document ID to update.'),
        type: type('string').describe('The possible values are `apn` or `gcm`.'),
        value: type('string').describe('The token value.'),
        appName: type('string').describe(
          'The name of the application to associate the token with.',
        ),
        'voipToken?': type('string').describe(
          'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PushToken: t.procedure
    .input(type({ 'token?': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PushInfo: t.procedure
    .output(
      type({
        'pushGatewayEnabled?': 'boolean',
        'defaultPushGateway?': 'boolean',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushTest: t.procedure
    .output(
      type({
        tokensCount: type('number.integer').describe(
          'The number of devices to which the test notification was sent.',
        ),
        message: type('string').describe('The translation key for the test result message.'),
        params: type('number.integer[]').describe(
          'Values used to format the translated result message.',
        ),
        success: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
