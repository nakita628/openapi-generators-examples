import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  tbValidator('param', Type.Object({ DtoDataType: Type.String() })),
  tbValidator(
    'header',
    Type.Object({
      authorization: Type.Optional(Type.String({ default: 'Auto' })),
      'api-version': Type.Optional(Type.String({ default: 'default' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
