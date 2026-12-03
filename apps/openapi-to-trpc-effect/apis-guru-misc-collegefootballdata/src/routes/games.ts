import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GameMediaSchema,
  GameSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
          team: Schema.optionalKey(Schema.String),
          home: Schema.optionalKey(Schema.String),
          away: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          division: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          seasonType: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          mediaType: Schema.optionalKey(Schema.String),
          classification: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GameMediaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          classification: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesWeather: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          ),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          seasonType: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          classification: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GameWeatherSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
