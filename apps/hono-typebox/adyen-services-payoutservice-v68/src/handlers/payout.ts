import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PayoutRequestSchema } from '../components'

export const payoutHandler = new Hono().post(
  '/payout',
  tbValidator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
