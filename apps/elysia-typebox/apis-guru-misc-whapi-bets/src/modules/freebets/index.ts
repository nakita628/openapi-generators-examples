import { Elysia, t } from 'elysia'
import { FreeBetSchema, FreeBetDetailSchema } from '../../components/schemas'
import { FreebetsModel } from './model'

export const freebets = new Elysia()
  .model({ FreeBet: FreeBetSchema, FreeBetDetail: FreeBetDetailSchema })
  .get('/freebets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FreebetsModel.getFreeBetsQuery,
    headers: FreebetsModel.getFreeBetsHeaders,
    response: { 200: 'FreeBet', 204: t.Void() },
    detail: {
      tags: ['Bets'],
      summary: 'Returns available free bets',
      description: 'Retrieves the current free bets available for a customer.',
      operationId: 'getFreeBets',
    },
  })
