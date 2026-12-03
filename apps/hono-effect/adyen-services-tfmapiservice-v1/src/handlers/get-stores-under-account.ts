import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetStoresUnderAccountRequestSchema } from '../components'

export const getStoresUnderAccountHandler = new Hono().post(
  '/getStoresUnderAccount',
  sValidator('json', Schema.toStandardSchemaV1(GetStoresUnderAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
