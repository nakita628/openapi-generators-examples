import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  tbValidator(
    'query',
    Type.Object({ ABN: Type.Optional(Type.String()), USI: Type.Optional(Type.String()) }),
  ),
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
