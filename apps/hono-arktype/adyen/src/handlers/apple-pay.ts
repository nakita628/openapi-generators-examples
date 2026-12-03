import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApplePaySessionRequestSchema } from '../components'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', ApplePaySessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
