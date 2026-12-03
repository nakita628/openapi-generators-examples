import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  tbValidator('param', Type.Object({ skuId: Type.String({ examples: ['1'] }) })),
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      accept: Type.Optional(Type.String({ default: 'application/json' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
