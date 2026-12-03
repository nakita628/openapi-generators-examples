import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StandalonePaymentCancelRequestSchema } from '../components'

export const cancelsHandler = new Hono().post(
  '/cancels',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', StandalonePaymentCancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
