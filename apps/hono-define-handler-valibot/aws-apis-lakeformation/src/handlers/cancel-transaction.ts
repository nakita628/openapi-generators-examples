import { Hono } from 'hono'
import { postCancelTransactionHandler } from '../routes'

export const cancelTransactionHandler = new Hono().post(
  '/CancelTransaction',
  postCancelTransactionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
