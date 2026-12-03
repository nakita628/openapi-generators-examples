import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TransferFundsRequestSchema } from '../components'

export const transferFundsHandler = new Hono().post(
  '/transferFunds',
  sValidator('json', TransferFundsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
