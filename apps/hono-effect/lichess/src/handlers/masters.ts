import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fen: Schema.optionalKey(Schema.String),
          play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
          until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
          moves: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          topGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(15))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masters/pgn/:gameId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ gameId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
