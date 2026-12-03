import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const statsHandler = new Hono()
  .get(
    '/stats/frequency/ngrams/:source_lang/:corpus/:ngram-size/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          corpus: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('nmc'))),
          'ngram-size': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('a word'))),
          contains: Schema.optionalKey(Schema.String),
          punctuation: Schema.optionalKey(Schema.String),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('oup'))),
          minFrequency: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          maxFrequency: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          minDocumentFrequency: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          maxDocumentFrequency: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          collate: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
          app_key: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/word/:source_lang/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corpus: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('nmc'))),
          wordform: Schema.optionalKey(Schema.String),
          trueCase: Schema.optionalKey(Schema.String),
          lemma: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('test'))),
          lexicalCategory: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
          app_key: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/frequency/words/:source_lang/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corpus: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('nmc'))),
          wordform: Schema.optionalKey(Schema.String),
          trueCase: Schema.optionalKey(Schema.String),
          lemma: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('test'))),
          lexicalCategory: Schema.optionalKey(Schema.String),
          grammaticalFeatures: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          collate: Schema.optionalKey(Schema.String),
          minFrequency: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          maxFrequency: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          minNormalizedFrequency: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          maxNormalizedFrequency: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(100n))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
          app_key: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
