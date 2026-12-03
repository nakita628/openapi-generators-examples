import { Hono } from 'hono'
import { postBalanceTransfersHandler } from '../routes'

export const balanceTransfersHandler = new Hono().post(
  '/balanceTransfers',
  postBalanceTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
