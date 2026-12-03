import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CacheInvalidationRequestSchemaSchema } from '../components'

export const cachekeyHandler = new Hono().post(
  '/cachekey/invalidate',
  sValidator('json', Schema.toStandardSchemaV1(CacheInvalidationRequestSchemaSchema)),
  (c) => { throw new Error('Not implemented') },
)
