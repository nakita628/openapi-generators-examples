import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const proxyHandler = new Hono().get(
  '/proxy',
  tbValidator(
    'query',
    Type.Object({
      Token: Type.Optional(Type.String()),
      Address: Type.Optional(Type.String()),
      Port: Type.Optional(Type.String()),
      Protocol: Type.Optional(Type.String()),
      AccessType: Type.Optional(Type.String()),
      ResponseTime: Type.Optional(Type.String()),
      IsSsl: Type.Optional(Type.String()),
      Uptime: Type.Optional(Type.String()),
      Country: Type.Optional(Type.String()),
      Continent: Type.Optional(Type.String()),
      Timezone: Type.Optional(Type.String()),
      LastTested: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      correlation_id: Type.Optional(
        Type.String({ default: 'd85ab6a3-51a9-4359-b9d3-41f5dffb366e' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
