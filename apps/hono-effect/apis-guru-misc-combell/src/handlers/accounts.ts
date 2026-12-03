import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AssetTypeSchema, CreateAccountSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
          ),
          asset_type: Schema.optionalKey(AssetTypeSchema),
          identifier: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Return only accounts, matching the specified identifier.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', Schema.toStandardSchemaV1(CreateAccountSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:accountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The id of the account.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
