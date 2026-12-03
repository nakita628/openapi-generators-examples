import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const jurisdictiongeographyHandler = new Hono().get(
  '/jurisdictiongeography',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(
        Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
