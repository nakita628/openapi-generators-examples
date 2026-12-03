import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ResourceExportRequestSchema, GraphExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post(
    '/exports/graph',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(GraphExportRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/resource',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(ResourceExportRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
