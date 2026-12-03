import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiTestHandler = new Hono().get(
  '/api.test',
  tbValidator(
    'query',
    Type.Object({ error: Type.Optional(Type.String()), foo: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
