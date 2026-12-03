import { Elysia, t } from 'elysia'
import { DripModel } from './model'

export const drip = new Elysia().get('/drip', ({ query }) => { throw new Error('Not implemented') }, {
  query: DripModel.getDripQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Drips data over a duration after an optional initial delay.',
    operationId: 'getDrip',
  },
})
