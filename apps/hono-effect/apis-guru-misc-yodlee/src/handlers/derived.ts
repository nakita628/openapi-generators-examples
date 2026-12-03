import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const derivedHandler = new Hono()
  .get(
    '/derived/holdingSummary',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.optionalKey(Schema.String),
          classificationType: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/networth',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          interval: Schema.optionalKey(Schema.String),
          skip: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          toDate: Schema.optionalKey(Schema.String),
          top: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/derived/transactionSummary',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          categoryType: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          groupBy: Schema.String,
          include: Schema.optionalKey(Schema.String),
          includeUserCategory: Schema.optionalKey(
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
          interval: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
