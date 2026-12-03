import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const batchHandler = new Hono().get(
  '/batch',
  tbValidator(
    'query',
    Type.Object({ urls: Type.String(), key: Type.String(), token: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
