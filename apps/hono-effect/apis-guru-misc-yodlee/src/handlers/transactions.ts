import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TransactionCategorizationRuleRequestSchema,
  TransactionCategoryRequestSchema,
  TransactionRequestSchema,
  UpdateCategoryRequestSchema,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          baseType: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          categoryType: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          detailCategoryId: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          highLevelCategoryId: Schema.optionalKey(Schema.String),
          keyword: Schema.optionalKey(Schema.String),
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
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories', (c) => { throw new Error('Not implemented') })
  .put(
    '/transactions/categories',
    sValidator('json', Schema.toStandardSchemaV1(UpdateCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories',
    sValidator('json', Schema.toStandardSchemaV1(TransactionCategoryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories/rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/transactions/categories/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          ruleParam: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransactionCategorizationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('run').pipe(Schema.withDecodingDefaultType(Effect.succeed('run'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactions/categories/rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/transactions/categories/txnRules', (c) => { throw new Error('Not implemented') })
  .delete(
    '/transactions/categories/:categoryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          baseType: Schema.optionalKey(Schema.String),
          categoryId: Schema.optionalKey(Schema.String),
          categoryType: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          detailCategoryId: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          highLevelCategoryId: Schema.optionalKey(Schema.String),
          keyword: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transactions/:transactionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
