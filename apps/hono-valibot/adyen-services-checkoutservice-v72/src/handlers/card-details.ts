import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CardDetailsRequestSchema } from '../components'

export const cardDetailsHandler = new Hono().post(
  '/cardDetails',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', CardDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
