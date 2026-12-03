import { Hono } from 'hono'
import { postTransactionHandler } from '../routes'

export const transactionHandler = new Hono().post(
  '/transaction',
  postTransactionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
