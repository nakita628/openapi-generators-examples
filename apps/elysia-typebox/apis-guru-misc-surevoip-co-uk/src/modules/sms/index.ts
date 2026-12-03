import { Elysia, t } from 'elysia'
import { SmsModel } from './model'

export const sms = new Elysia().get('/sms', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['sms'], summary: 'List SMS', operationId: 'getSms' },
})
