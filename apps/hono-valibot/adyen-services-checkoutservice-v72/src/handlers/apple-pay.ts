import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApplePaySessionRequestSchema } from '../components'

export const applePayHandler = new Hono().post(
  '/applePay/sessions',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', ApplePaySessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
