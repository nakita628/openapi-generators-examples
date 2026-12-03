import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const regionsHandler = new Hono().get(
  '/regions',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
