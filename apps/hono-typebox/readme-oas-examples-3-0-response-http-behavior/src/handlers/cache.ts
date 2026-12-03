import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cacheHandler = new Hono().get(
  '/cache',
  tbValidator(
    'header',
    Type.Object({
      'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
      'if-none-match': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
