import { Hono } from 'hono'
import { getTransactionsHandler, getTransactionsIdHandler } from '../routes'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    getTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactions/:id',
    getTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
