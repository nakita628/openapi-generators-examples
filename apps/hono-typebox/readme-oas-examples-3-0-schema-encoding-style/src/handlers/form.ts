import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formHandler = new Hono().put(
  '/form/primitive',
  tbValidator(
    'form',
    Type.Object({
      primitive: Type.Optional(Type.String()),
      array: Type.Optional(Type.Array(Type.String())),
      object: Type.Optional(
        Type.Object({ foo: Type.Optional(Type.String()), bar: Type.Optional(Type.String()) }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
