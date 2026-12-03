import { Hono } from 'hono'
import { getTransactionIdHandler } from '../routes'

export const transactionHandler = new Hono().get(
  '/transaction/:id',
  getTransactionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
