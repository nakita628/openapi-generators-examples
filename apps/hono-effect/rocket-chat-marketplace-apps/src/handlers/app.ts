import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          jsonSchemaExamples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'],
        }),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        method: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] }),
        ),
        logLevel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        startDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
        ),
        endDate: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
        ),
        offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [50] }),
        ),
        count: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [10] }),
        ),
        sort: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
