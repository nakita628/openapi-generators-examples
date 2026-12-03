import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const genresHandler = new Hono().get(
  '/genres',
  tbValidator(
    'query',
    Type.Object({
      top_level_only: Type.Optional(
        Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1], default: 0 }),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
