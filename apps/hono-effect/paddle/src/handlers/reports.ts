import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ReportStatusQueryEnumSchema, ReportCreateSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ReportStatusQueryEnumSchema)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports', sValidator('json', Schema.toStandardSchemaV1(ReportCreateSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/:report_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_id/download-url',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
