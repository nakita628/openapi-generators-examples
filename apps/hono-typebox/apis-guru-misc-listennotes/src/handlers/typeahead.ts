import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const typeaheadHandler = new Hono().get(
  '/typeahead',
  tbValidator(
    'query',
    Type.Object({
      q: Type.String({ examples: ['star wars'] }),
      show_podcasts: Type.Optional(
        Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1], default: 0 }),
      ),
      show_genres: Type.Optional(
        Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1], default: 0 }),
      ),
      safe_mode: Type.Optional(
        Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
