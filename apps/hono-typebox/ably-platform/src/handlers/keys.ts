import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TokenRequestSchema, SignedTokenRequestSchema } from '../components'

export const keysHandler = new Hono().post(
  '/keys/:keyName/requestToken',
  tbValidator('param', Type.Object({ keyName: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(
        Type.Union([
          Type.Literal('json'),
          Type.Literal('jsonp'),
          Type.Literal('msgpack'),
          Type.Literal('html'),
        ]),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
  tbValidator('json', Type.Union([TokenRequestSchema, SignedTokenRequestSchema])),
  (c) => { throw new Error('Not implemented') },
)
