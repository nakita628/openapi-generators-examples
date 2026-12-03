import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const s3Handler = new Hono().get(
  '/s3/private/:rest',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ rest: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
