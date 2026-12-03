import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const searchHandler = new Hono().get(
  '/search/:aspectId/fullsearch',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        aspectId: Schema.Literals([
          'complete',
          'corpreg',
          'bcgaz1',
          'bcgaz2',
          'oic',
          'psl',
          'ecb',
          'hscr',
          'arch_oic',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('complete'))),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('water'))),
        s: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        e: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        nFrag: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
        lFrag: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
