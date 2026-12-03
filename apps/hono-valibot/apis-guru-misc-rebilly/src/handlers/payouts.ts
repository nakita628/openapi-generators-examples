import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PayoutRequestSchema, ResourceIdSchema } from '../components'

export const payoutsHandler = new Hono().post(
  '/payouts',
  sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
  sValidator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
