import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().post(
  '/',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(Type.String()),
      propWithReadOnly: Type.Optional(Type.String({ readOnly: true })),
      propWithWriteOnly: Type.Optional(Type.String({ writeOnly: true })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
