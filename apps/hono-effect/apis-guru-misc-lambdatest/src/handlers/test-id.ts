import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const testIdHandler = new Hono()
  .get(
    '/:test_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:test_id/zip',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ test_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
