import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PayoutRequestSchema } from '../components'

export const payoutHandler = new Hono().post(
  '/payout',
  sValidator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
