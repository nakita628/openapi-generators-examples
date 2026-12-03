import { Elysia } from 'elysia'
import { GetTokenBalanceSchema, GetTokenBalanceRequestSchema } from '../../components/schemas'
import { GettokenbalanceModel } from './model'

export const gettokenbalance = new Elysia()
  .model({
    GetTokenBalance: GetTokenBalanceSchema,
    GetTokenBalanceRequest: GetTokenBalanceRequestSchema,
  })
  .post('/getTokenBalance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GettokenbalanceModel.getTokenBalanceHeaders,
    body: 'GetTokenBalanceRequest',
    response: { 200: 'GetTokenBalance' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getTokenBalance',
      description: 'Returns the token balance of a given address.',
      operationId: 'getTokenBalance',
    },
  })
