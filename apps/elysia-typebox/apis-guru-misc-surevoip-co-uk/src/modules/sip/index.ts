import { Elysia, t } from 'elysia'
import { SipModel } from './model'

export const sip = new Elysia().get('/sip', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: ['sip'], summary: 'List all SIP accounts', operationId: 'getSip' },
})
