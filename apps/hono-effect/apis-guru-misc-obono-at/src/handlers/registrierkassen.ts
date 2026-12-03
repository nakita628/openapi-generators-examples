import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AbschlussbelegdatenSchema, BelegdatenSchema } from '../components'

export const registrierkassenHandler = new Hono()
  .get(
    '/registrierkassen/:registrierkasseUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrierkassen/:registrierkasseUuid/abschluss',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AbschlussbelegdatenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/belege',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['export', 'beleg', 'uuidlist']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('export')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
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
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          before: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          gte: Schema.optionalKey(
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
          lte: Schema.optionalKey(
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
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registrierkassen/:registrierkasseUuid/belege/:belegUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ registrierkasseUuid: Schema.String, belegUuid: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BelegdatenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/dep',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrierkassen/:registrierkasseUuid/monatsbelege',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registrierkasseUuid: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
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
          month: Schema.optionalKey(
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
