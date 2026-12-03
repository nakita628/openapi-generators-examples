import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  tbValidator('query', Type.Object({ compliance_type: Type.Optional(Type.String()) })),
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
