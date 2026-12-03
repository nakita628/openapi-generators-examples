import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DonationPaymentRequestSchema } from '../components'

export const donationsHandler = new Hono().post(
  '/donations',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', DonationPaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
