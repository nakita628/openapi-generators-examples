import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productHandler = new Hono().get(
  '/product/:epid',
  tbValidator('param', Type.Object({ epid: Type.String() })),
  tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
