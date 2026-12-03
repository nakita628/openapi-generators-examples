import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CheckoutForwardRequestSchema } from '../components'

export const forwardHandler = new Hono().post(
  '/forward',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', CheckoutForwardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
