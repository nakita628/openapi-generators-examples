import { Hono } from 'hono'
import {
  getTransactionsHandler,
  postTransactionsSearchHandler,
  postTransactionsMessagesHandler,
  postTransactionsQosHandler,
} from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/search',
    postTransactionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/messages',
    postTransactionsMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transactions/qos',
    postTransactionsQosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
