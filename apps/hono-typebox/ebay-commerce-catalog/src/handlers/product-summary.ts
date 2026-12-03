import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productSummaryHandler = new Hono().get(
  '/product_summary/search',
  tbValidator(
    'query',
    Type.Object({
      aspect_filter: Type.Optional(Type.String()),
      category_ids: Type.Optional(Type.String()),
      fieldgroups: Type.Optional(Type.String()),
      gtin: Type.Optional(Type.String()),
      limit: Type.Optional(Type.String()),
      mpn: Type.Optional(Type.String()),
      offset: Type.Optional(Type.String()),
      q: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
