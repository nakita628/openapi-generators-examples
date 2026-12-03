import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DonationPaymentRequestSchema } from '../components'

export const donationsHandler = new Hono().post(
  '/donations',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', DonationPaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
