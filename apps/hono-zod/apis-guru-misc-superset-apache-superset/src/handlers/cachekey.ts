import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CacheInvalidationRequestSchemaSchema } from '../components'

export const cachekeyHandler = new Hono().post(
  '/cachekey/invalidate',
  sValidator('json', CacheInvalidationRequestSchemaSchema),
  (c) => { throw new Error('Not implemented') },
)
