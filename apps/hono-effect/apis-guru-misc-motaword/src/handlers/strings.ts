import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  DeprecatedStringTranslationContentSchema,
  TranslationMemoryUnitSchema,
} from '../components'

export const stringsHandler = new Hono()
  .get(
    '/strings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.optionalKey(Schema.String),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/strings',
    sValidator('json', Schema.toStandardSchemaV1(TranslationMemoryUnitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/strings',
    sValidator('json', Schema.toStandardSchemaV1(DeprecatedStringTranslationContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/strings/:languageCode/package',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ languageCode: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          async: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          email: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/strings/:languageCode/package/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ languageCode: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
