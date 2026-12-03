import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FindListingRecommendationRequestSchema } from '../components'

export const findHandler = new Hono().post(
  '/find',
  tbValidator(
    'query',
    Type.Object({
      filter: Type.Optional(Type.String()),
      limit: Type.Optional(Type.String()),
      offset: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  tbValidator('json', FindListingRecommendationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
