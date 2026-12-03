import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PayoutRequestSchema, ResourceIdSchema } from '../components'

export const payoutsHandler = new Hono().post(
  '/payouts',
  sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  sValidator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
