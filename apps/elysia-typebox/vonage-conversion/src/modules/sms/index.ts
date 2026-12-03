import { Elysia, t } from 'elysia'
import { SmsModel } from './model'

export const sms = new Elysia().post('/sms', ({ query }) => { throw new Error('Not implemented') }, {
  query: SmsModel.smsConversionQuery,
  response: { 200: t.Void(), 401: t.Void(), 402: t.Void(), 420: t.Void(), 423: t.Void() },
  detail: {
    tags: ['SMS Conversion'],
    summary: 'Tell Nexmo if your SMS message was successful',
    description:
      'Send a Conversion API request with information about the SMS message identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
    operationId: 'smsConversion',
  },
})
