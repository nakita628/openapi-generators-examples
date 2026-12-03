import { Elysia } from 'elysia'
import { V3Model } from './model'

export const v3 = new Elysia().get('/v3/accounts/:ican/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: V3Model.getTransactionsByIdv3Params,
  query: V3Model.getTransactionsByIdv3Query,
  response: { 200: V3Model.getTransactionsByIdv3Response200 },
  detail: {
    tags: ['Transactions'],
    summary: 'List transactions for an account (v3)',
    description:
      'Retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages.\n',
    operationId: 'getTransactionsByIdv3',
  },
})
