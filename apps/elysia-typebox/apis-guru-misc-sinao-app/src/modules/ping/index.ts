import { Elysia, t } from 'elysia'
import { PingModel } from './model'

export const ping = new Elysia().get('/ping', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 405: t.Void() },
  detail: { tags: ['hidden'], summary: 'Ping server', operationId: 'auth.ping' },
})
