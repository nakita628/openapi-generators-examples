import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TransferFundsRequestSchema } from '../components'

export const transferFundsHandler = new Hono().post(
  '/transferFunds',
  tbValidator('json', TransferFundsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
