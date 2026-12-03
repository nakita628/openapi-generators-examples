import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricUpdateInputSchema,
} from '../components'

export const billableMetricsHandler = new Hono()
  .get(
    '/billable_metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metrics',
    sValidator('json', Schema.toStandardSchemaV1(BillableMetricCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billable_metrics/evaluate_expression',
    sValidator('json', Schema.toStandardSchemaV1(BillableMetricEvaluateExpressionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billable_metrics/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billable_metrics/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillableMetricUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billable_metrics/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['storage'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
