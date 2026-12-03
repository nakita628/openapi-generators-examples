import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const nameAuthoritiesHandler = new Hono().get(
  '/nameAuthorities',
  tbValidator(
    'query',
    Type.Object({
      outputFormat: Type.Optional(
        Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
