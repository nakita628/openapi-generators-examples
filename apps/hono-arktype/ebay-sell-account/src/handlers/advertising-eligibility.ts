import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  sValidator('query', type({ 'program_types?': 'string' })),
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
