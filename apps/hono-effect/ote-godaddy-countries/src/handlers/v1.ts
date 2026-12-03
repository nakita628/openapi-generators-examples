import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketId: Schema.String,
          regionTypeId: Schema.optionalKey(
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
          regionName: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['key', 'label']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('key')),
          ),
          order: Schema.Literals(['ascending', 'descending']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ascending')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ countryKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketId: Schema.String,
          sort: Schema.Literals(['key', 'label']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('key')),
          ),
          order: Schema.Literals(['ascending', 'descending']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ascending')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
