import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const freebetsHandler = new Hono().get(
  '/freebets',
  tbValidator(
    'query',
    Type.Object({
      fields: Type.Optional(Type.Array(Type.String())),
      include: Type.Optional(Type.Array(Type.String())),
      exclude: Type.Optional(Type.Array(Type.String())),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
