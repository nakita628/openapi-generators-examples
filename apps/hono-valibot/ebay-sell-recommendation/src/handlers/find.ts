import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FindListingRecommendationRequestSchema } from '../components'

export const findHandler = new Hono().post(
  '/find',
  sValidator(
    'query',
    v.partial(v.object({ filter: v.string(), limit: v.string(), offset: v.string() })),
  ),
  sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
  sValidator('json', FindListingRecommendationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
