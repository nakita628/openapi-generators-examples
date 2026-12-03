import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filtersHandler = new Hono()
  .get(
    '/filters',
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/filters/:endpoint',
    tbValidator(
      'param',
      Type.Object({
        endpoint: Type.Union([
          Type.Literal('entries'),
          Type.Literal('inflections'),
          Type.Literal('translations'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
