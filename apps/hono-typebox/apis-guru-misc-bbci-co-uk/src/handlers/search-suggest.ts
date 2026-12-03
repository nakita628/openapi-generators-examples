import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchSuggestHandler = new Hono().get(
  '/search-suggest',
  tbValidator(
    'query',
    Type.Object({
      q: Type.String(),
      lang: Type.Union([
        Type.Literal('en'),
        Type.Literal('cy'),
        Type.Literal('ga'),
        Type.Literal('gd'),
        Type.Literal('pi'),
      ]),
      rights: Type.Optional(
        Type.Union([Type.Literal('mobile'), Type.Literal('tv'), Type.Literal('web')], {
          default: 'web',
        }),
      ),
      availability: Type.Optional(
        Type.Union([Type.Literal('all'), Type.Literal('available')], { default: 'available' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
