import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FindListingRecommendationRequestSchema } from '../components'

export const findHandler = new Hono().post(
  '/find',
  sValidator(
    'query',
    z.object({
      filter: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
  sValidator('json', FindListingRecommendationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
