import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  tbValidator(
    'query',
    Type.Object({
      lang: Type.Optional(Type.Union([Type.Literal('es'), Type.Literal('en')], { default: 'es' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
