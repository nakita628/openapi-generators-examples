import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BalanceTransferRequestSchema } from '../components'

export const balanceTransfersHandler = new Hono().post(
  '/balanceTransfers',
  tbValidator('json', BalanceTransferRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
