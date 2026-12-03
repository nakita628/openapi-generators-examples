import { Elysia } from 'elysia'
import { EmptySchema } from '../../components/schemas'
import { TransactionModel } from './model'

export const transaction = new Elysia()
  .model({ Empty: EmptySchema })
  .post('/transaction', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Create a new transaction. Transfer Ether between accounts',
      operationId: 'postTransaction',
      security: [{ Key2: [] }],
    },
  })
  .options('/transaction', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransaction' },
  })
  .get('/transaction/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.getTransactionByHashParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get information about transaction by the transaction hash value',
      operationId: 'getTransactionByHash',
      security: [{ Key2: [] }],
    },
  })
  .options('/transaction/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.optionsTransactionByHashParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransactionByHash' },
  })
  .get('/transaction/:hash/receipt', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.getTransactionByHashReceiptParams,
    response: { 200: 'Empty' },
    detail: {
      tags: [],
      description: 'Get receipt detail information',
      operationId: 'getTransactionByHashReceipt',
      security: [{ Key2: [] }],
    },
  })
  .options('/transaction/:hash/receipt', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransactionModel.optionsTransactionByHashReceiptParams,
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsTransactionByHashReceipt' },
  })
