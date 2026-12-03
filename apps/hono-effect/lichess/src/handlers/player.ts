import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SpeedSchema } from '../components'

export const playerHandler = new Hono().get(
  '/player',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        player: Schema.String,
        color: Schema.Literals(['white', 'black']),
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
        modes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['casual', 'rated']))),
          ),
        ),
        since: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1952-01'))),
        until: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('3000-12'))),
        moves: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(8))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(8))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
