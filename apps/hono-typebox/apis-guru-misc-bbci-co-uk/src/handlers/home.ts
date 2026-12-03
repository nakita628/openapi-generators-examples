import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const homeHandler = new Hono().get(
  '/home/highlights',
  tbValidator(
    'query',
    Type.Object({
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
      mixin: Type.Optional(Type.Union([Type.Literal('live'), Type.Literal('promotions')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
