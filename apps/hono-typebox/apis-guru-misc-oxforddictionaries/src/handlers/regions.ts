import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  tbValidator('param', Type.Object({ source_language: Type.Literal('en') })),
  tbValidator(
    'header',
    Type.Object({
      app_id: Type.Optional(Type.String({ default: '5037d509' })),
      app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
