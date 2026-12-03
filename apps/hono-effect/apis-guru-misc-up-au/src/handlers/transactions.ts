import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  TransactionStatusEnumSchema,
  UpdateTransactionCategoryRequestSchema,
  UpdateTransactionTagsRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[size]': Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          'filter[status]': Schema.optionalKey(TransactionStatusEnumSchema),
          'filter[since]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'filter[until]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'filter[category]': Schema.optionalKey(Schema.String),
          'filter[tag]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactions/:transactionId/relationships/category',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTransactionCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/:transactionId/relationships/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTransactionTagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/:transactionId/relationships/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTransactionTagsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
