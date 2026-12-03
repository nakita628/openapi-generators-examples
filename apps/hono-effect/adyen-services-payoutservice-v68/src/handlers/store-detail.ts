import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoreDetailRequestSchema } from '../components'

export const storeDetailHandler = new Hono().post(
  '/storeDetail',
  sValidator('json', Schema.toStandardSchemaV1(StoreDetailRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
