import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  tbValidator(
    'param',
    Type.Object({
      area: Type.Union([
        Type.Literal('a'),
        Type.Literal('e'),
        Type.Literal('g'),
        Type.Literal('h'),
        Type.Literal('p'),
        Type.Literal('s'),
        Type.Literal('w'),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
