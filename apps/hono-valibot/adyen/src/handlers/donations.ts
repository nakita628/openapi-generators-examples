import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DonationPaymentRequestSchema } from '../components'

export const donationsHandler = new Hono().post(
  '/donations',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', DonationPaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
