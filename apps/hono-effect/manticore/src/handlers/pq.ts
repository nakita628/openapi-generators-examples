import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PercolateRequestSchema } from '../components'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ table: Schema.String }))),
  sValidator('json', Schema.toStandardSchemaV1(PercolateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
