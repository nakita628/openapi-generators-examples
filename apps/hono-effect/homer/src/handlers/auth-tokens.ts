import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AuthTokenCreateSchema, AuthTokenUpdateSchema } from '../components'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[active]': Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth-tokens',
    sValidator('json', Schema.toStandardSchemaV1(AuthTokenCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth-tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth-tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AuthTokenUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth-tokens/:tokenId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
