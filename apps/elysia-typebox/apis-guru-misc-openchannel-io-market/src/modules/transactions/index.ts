import { Elysia, t } from 'elysia'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .get('/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.getTransactionsQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['transactions : Find payments and refunds '],
      summary: 'Returns a paginated list of transactions',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      operationId: 'getTransactions',
    },
  })
  .get('/transactions/:transactionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.getTransactionsByTransactionIdParams,
    response: { 400: t.Void() },
    detail: {
      tags: ['transactions : Find payments and refunds '],
      summary: 'Returns a transaction',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      operationId: 'getTransactionsByTransactionId',
    },
  })
  .post('/transactions/:transactionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.postTransactionsByTransactionIdParams,
    query: TransactionsModel.postTransactionsByTransactionIdQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['transactions : Find payments and refunds '],
      summary: 'Updates a transaction',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      operationId: 'postTransactionsByTransactionId',
    },
  })
  .delete('/transactions/:transactionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.deleteTransactionsByTransactionIdParams,
    response: { 400: t.Void() },
    detail: {
      tags: ['transactions : Find payments and refunds '],
      summary: 'Deleted a transaction',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      operationId: 'deleteTransactionsByTransactionId',
    },
  })
