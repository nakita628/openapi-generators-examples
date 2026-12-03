import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SpeedSchema } from '../components'

export const lichessHandler = new Hono().get(
  '/lichess',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        variant: Schema.Literals([
          'standard',
          'chess960',
          'crazyhouse',
          'antichess',
          'atomic',
          'horde',
          'kingOfTheHill',
          'racingKings',
          'threeCheck',
          'fromPosition',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('standard'))),
        fen: Schema.optionalKey(Schema.String),
        play: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        speeds: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(SpeedSchema)),
          ),
        ),
        ratings: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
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
                  .pipe(
                    Schema.decodeTo(
                      Schema.Literals([0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500]),
                    ),
                  ),
              ),
            ),
          ),
        ),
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
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(4))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
        recentGames: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(4))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
        history: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
