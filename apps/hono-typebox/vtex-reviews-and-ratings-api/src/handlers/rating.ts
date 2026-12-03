import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  tbValidator('param', Type.Object({ productId: Type.String({ examples: ['1'] }) })),
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      accept: Type.Optional(Type.String({ default: 'application/json' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
