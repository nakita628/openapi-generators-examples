import { Elysia, t } from 'elysia'
import { UserAgentModel } from './model'

export const userAgent = new Elysia().get('/user-agent', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Request inspection'],
    summary: "Return the incoming requests's User-Agent header.",
    operationId: 'getUserAgent',
  },
})
