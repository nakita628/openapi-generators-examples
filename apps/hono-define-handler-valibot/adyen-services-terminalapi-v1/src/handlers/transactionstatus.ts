import { Hono } from 'hono'
import { postTransactionstatusHandler } from '../routes'

export const transactionstatusHandler = new Hono().post(
  '/transactionstatus',
  postTransactionstatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
