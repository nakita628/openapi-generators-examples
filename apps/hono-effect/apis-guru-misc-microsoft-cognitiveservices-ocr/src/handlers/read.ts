import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ImageUrlSchema } from '../components'

export const readHandler = new Hono()
  .post(
    '/read/core/asyncBatchAnalyze',
    sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/read/operations/:operationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ operationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
