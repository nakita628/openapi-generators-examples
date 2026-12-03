import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ComplexBetRequestBodySchema, SingleBetRequestBodySchema } from '../components'

export const betHandler = new Hono()
  .post(
    '/bet/complex',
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
    tbValidator('json', ComplexBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bet/single',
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
    tbValidator('json', SingleBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
