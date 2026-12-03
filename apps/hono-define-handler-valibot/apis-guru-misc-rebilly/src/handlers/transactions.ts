import { Hono } from 'hono'
import {
  getTransactionsHandler,
  postTransactionsHandler,
  getTransactionsIdHandler,
  patchTransactionsIdHandler,
  postTransactionsIdQueryHandler,
  postTransactionsIdRefundHandler,
  getTransactionsIdTimelineHandler,
  postTransactionsIdTimelineHandler,
  getTransactionsIdTimelineMessageIdHandler,
  deleteTransactionsIdTimelineMessageIdHandler,
  postTransactionsIdUpdateHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions',
    postTransactionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:id',
    getTransactionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transactions/:id',
    patchTransactionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:id/query',
    postTransactionsIdQueryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:id/refund',
    postTransactionsIdRefundHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:id/timeline',
    getTransactionsIdTimelineHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:id/timeline',
    postTransactionsIdTimelineHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:id/timeline/:messageId',
    getTransactionsIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactions/:id/timeline/:messageId',
    deleteTransactionsIdTimelineMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/:id/update',
    postTransactionsIdUpdateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
