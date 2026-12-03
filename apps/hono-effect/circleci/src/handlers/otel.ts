import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateExporterRequestSchema } from '../components'

export const otelHandler = new Hono()
  .get(
    '/otel/exporters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'org-id': Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/otel/exporters',
    sValidator('json', Schema.toStandardSchemaV1(CreateExporterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/otel/exporters/:otel_exporter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ otel_exporter_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
