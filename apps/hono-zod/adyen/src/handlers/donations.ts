import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DonationPaymentRequestSchema } from '../components'

export const donationsHandler = new Hono().post(
  '/donations',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', DonationPaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
