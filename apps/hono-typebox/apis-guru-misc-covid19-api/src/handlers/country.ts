import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const countryHandler = new Hono()
  .get(
    '/country',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/all',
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
  .get(
    '/country/code',
    tbValidator(
      'query',
      Type.Object({
        code: Type.String(),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
