import { Hono } from 'hono'
import { postTransferFundsHandler } from '../routes'

export const transferFundsHandler = new Hono().post(
  '/transferFunds',
  postTransferFundsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
