import { Elysia } from 'elysia'
import { GetEthereumBalanceSchema, GetEthereumBalanceRequestSchema } from '../../components/schemas'
import { GetethereumbalanceModel } from './model'

export const getethereumbalance = new Elysia()
  .model({
    GetEthereumBalance: GetEthereumBalanceSchema,
    GetEthereumBalanceRequest: GetEthereumBalanceRequestSchema,
  })
  .post('/getEthereumBalance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetethereumbalanceModel.getEthereumBalanceHeaders,
    body: 'GetEthereumBalanceRequest',
    response: { 200: 'GetEthereumBalance' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getEthereumBalance',
      description: 'Returns the ethereum balance of a given address.',
      operationId: 'getEthereumBalance',
    },
  })
