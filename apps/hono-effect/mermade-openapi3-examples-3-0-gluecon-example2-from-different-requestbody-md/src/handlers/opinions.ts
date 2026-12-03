import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const opinionsHandler = new Hono().post(
  '/opinions',
  sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
