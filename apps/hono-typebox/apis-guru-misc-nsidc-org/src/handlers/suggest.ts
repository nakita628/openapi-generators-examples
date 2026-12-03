import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const suggestHandler = new Hono().get(
  '/suggest',
  tbValidator(
    'query',
    Type.Object({
      q: Type.String(),
      source: Type.Optional(
        Type.Union([Type.Literal('NSIDC'), Type.Literal('ADE')], { default: 'NSIDC' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
