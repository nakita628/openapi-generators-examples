import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const creditHandler = new Hono().get(
  '/credit',
  tbValidator(
    'query',
    Type.Object({
      keyid: Type.String(),
      credit: Type.Union([Type.Literal('1'), Type.Literal('2')]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
