import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FindListingRecommendationRequestSchema } from '../components'

export const findHandler = new Hono().post(
  '/find',
  sValidator('query', type({ 'filter?': 'string', 'limit?': 'string', 'offset?': 'string' })),
  sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
  sValidator('json', FindListingRecommendationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
