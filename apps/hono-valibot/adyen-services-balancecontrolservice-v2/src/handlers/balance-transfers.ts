import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BalanceTransferRequestSchema } from '../components'

export const balanceTransfersHandler = new Hono().post(
  '/balanceTransfers',
  sValidator('json', BalanceTransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
