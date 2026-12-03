import { Hono } from 'hono'
import {
  getTransactionsHandler,
  getTransactionsIdHandler,
  patchTransactionsTransactionIdRelationshipsCategoryHandler,
  postTransactionsTransactionIdRelationshipsTagsHandler,
  deleteTransactionsTransactionIdRelationshipsTagsHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:id',
    getTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transactions/:transactionId/relationships/category',
    patchTransactionsTransactionIdRelationshipsCategoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:transactionId/relationships/tags',
    postTransactionsTransactionIdRelationshipsTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/:transactionId/relationships/tags',
    deleteTransactionsTransactionIdRelationshipsTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
