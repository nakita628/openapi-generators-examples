import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  tbValidator(
    'query',
    Type.Object({ purpose: Type.Optional(Type.String()), format: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
