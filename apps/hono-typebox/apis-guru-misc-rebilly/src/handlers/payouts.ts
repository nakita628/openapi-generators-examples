import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PayoutRequestSchema, ResourceIdSchema } from '../components'

export const payoutsHandler = new Hono().post(
  '/payouts',
  tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
  tbValidator('json', PayoutRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
