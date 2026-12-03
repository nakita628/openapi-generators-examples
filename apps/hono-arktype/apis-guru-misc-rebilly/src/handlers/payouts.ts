import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PayoutRequestSchema, ResourceIdSchema } from '../components'

export const payoutsHandler = new Hono().post(
  '/payouts',
  sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
  sValidator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
