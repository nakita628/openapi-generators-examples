import { Elysia, t } from 'elysia'
import { MarketsModel } from './model'

export const markets = new Elysia().get('/markets/this', () => { throw new Error('Not implemented') }, {
  response: { 400: t.Void(), default: t.Void() },
  detail: {
    tags: ['markets : This marketplace'],
    summary: 'Returns the current marketplace',
    operationId: 'getMarketsThis',
  },
})
