import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sku: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
