import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { TransactionModel } from './model'

export const transaction = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/transaction', () => { throw new Error('Not implemented') }, {
    response: {
      200: TransactionModel.listTransactionsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Transaction'],
      summary: 'List Transactions',
      description: 'Return a list of all Transactions for the current Vendor',
      operationId: 'listTransactions',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/transaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: TransactionModel.createTransactionBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Transaction'],
      summary: 'Create Transaction',
      description: 'Creates a new Transaction',
      operationId: 'createTransaction',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/transaction/:transactionNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.getTransactionParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Transaction'],
      summary: 'Get Transaction ',
      description: "Return a Transaction by 'transactionNumber'",
      operationId: 'getTransaction',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/transaction/:transactionNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.updateTransactionParams,
    body: TransactionModel.updateTransactionBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Transaction'],
      summary: 'Update Transaction',
      description: 'Sets the provided properties to a Transaction. Return an updated Transaction',
      operationId: 'updateTransaction',
      security: [{ basicAuth: [] }],
    },
  })
