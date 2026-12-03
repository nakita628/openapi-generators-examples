import { Elysia } from 'elysia'
import { SmsModel } from './model'

export const sms = new Elysia().post('/sms', ({ query }) => { throw new Error('Not implemented') }, {
  query: SmsModel.SmsQuery,
  response: { 200: SmsModel.SmsResponse200 },
  detail: { tags: ['sms'], operationId: 'Sms' },
})
