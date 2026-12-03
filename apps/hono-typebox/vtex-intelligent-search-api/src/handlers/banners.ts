import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  tbValidator(
    'param',
    Type.Object({
      facets: Type.Optional(Type.Union([Type.String({ default: '/' }), Type.Null()])),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      query: Type.Optional(Type.String()),
      locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
