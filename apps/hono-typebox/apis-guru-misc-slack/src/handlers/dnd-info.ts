import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dndInfoHandler = new Hono().get(
  '/dnd.info',
  tbValidator(
    'query',
    Type.Object({ token: Type.Optional(Type.String()), user: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
