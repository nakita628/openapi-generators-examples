import { Elysia, t } from 'elysia'
import { PingModel } from './model'

export const ping = new Elysia().get('/ping', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Internal', 'Video'],
    summary: "Tell the backend you're an active viewer",
    operationId: 'Ping',
  },
})
