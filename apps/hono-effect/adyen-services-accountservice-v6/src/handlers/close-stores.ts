import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CloseStoresRequestSchema } from '../components'

export const closeStoresHandler = new Hono().post(
  '/closeStores',
  sValidator('json', Schema.toStandardSchemaV1(CloseStoresRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
