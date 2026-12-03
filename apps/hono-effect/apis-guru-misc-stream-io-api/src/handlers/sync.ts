import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SyncRequestSchema } from '../components'

export const syncHandler = new Hono().post(
  '/sync',
  sValidator('json', Schema.toStandardSchemaV1(SyncRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
