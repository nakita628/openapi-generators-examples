import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dealItemHandler = new Hono().get(
  '/deal_item',
  tbValidator(
    'query',
    Type.Object({
      category_ids: Type.Optional(Type.String()),
      commissionable: Type.Optional(Type.String()),
      delivery_country: Type.Optional(Type.String()),
      limit: Type.Optional(Type.String()),
      offset: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
