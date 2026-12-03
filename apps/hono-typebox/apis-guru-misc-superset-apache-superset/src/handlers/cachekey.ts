import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CacheInvalidationRequestSchemaSchema } from '../components'

export const cachekeyHandler = new Hono().post(
  '/cachekey/invalidate',
  tbValidator('json', CacheInvalidationRequestSchemaSchema),
  (c) => { throw new Error('Not implemented') },
)
