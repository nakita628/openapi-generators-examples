import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userAccounts/:userAccountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userAccountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
