import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const caseCountAnalyticsByCaseFiledDateHandler = new Hono().get(
  '/caseCountAnalyticsByCaseFiledDate',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        ),
        pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        groupBy: Schema.Literals(['Yearly', 'Quarterly', 'Monthly', 'Weekly']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
