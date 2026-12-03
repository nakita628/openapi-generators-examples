import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  sValidator('query', v.partial(v.object({ program_types: v.string() }))),
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
