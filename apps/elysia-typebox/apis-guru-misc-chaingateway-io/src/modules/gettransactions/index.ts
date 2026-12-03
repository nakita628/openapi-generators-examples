import { Elysia } from 'elysia'
import {
  TransactionSchema,
  GetTransactionsSchema,
  GetTransactionsRequestSchema,
} from '../../components/schemas'
import { GettransactionsModel } from './model'

export const gettransactions = new Elysia()
  .model({
    Transaction: TransactionSchema,
    GetTransactions: GetTransactionsSchema,
    GetTransactionsRequest: GetTransactionsRequestSchema,
  })
  .post('/getTransactions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GettransactionsModel.getTransactionsHeaders,
    body: 'GetTransactionsRequest',
    response: { 200: 'GetTransactions' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getTransactions',
      description:
        'Returns information like confirmations, token contract address, amount, gas price and more of a given transaction.',
      operationId: 'getTransactions',
    },
  })
