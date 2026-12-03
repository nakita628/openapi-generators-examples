import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  tbValidator('query', Type.Object({ program_types: Type.Optional(Type.String()) })),
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
