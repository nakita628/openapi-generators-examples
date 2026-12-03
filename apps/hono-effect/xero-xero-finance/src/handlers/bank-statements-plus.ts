import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        BankAccountID: Schema.String.check(Schema.isUUID()),
        FromDate: Schema.String.annotate({ jsonSchemaExamples: ['2020-07-01'] }),
        ToDate: Schema.String.annotate({ jsonSchemaExamples: ['2021-06-30'] }),
        SummaryOnly: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
