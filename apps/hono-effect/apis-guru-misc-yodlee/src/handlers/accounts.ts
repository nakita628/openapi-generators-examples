import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateAccountRequestSchema,
  EvaluateAddressRequestSchema,
  UpdateAccountRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          providerAccountId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator('json', Schema.toStandardSchemaV1(CreateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/evaluateAddress',
    sValidator('json', Schema.toStandardSchemaV1(EvaluateAddressRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/historicalBalances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          includeCF: Schema.optionalKey(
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
    '/accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.BigIntFromString.check(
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
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.BigIntFromString.check(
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
