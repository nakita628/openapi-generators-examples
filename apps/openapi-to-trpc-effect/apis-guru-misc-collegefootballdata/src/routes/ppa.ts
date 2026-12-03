import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../components'

const t = initTRPC.create()

export const ppaRouter = t.router({
  getPpaGames: t.procedure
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
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          excludeGarbageTime: Schema.optionalKey(Schema.Boolean),
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GamePPASchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersGames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2013)),
          ),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          team: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
          playerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          threshold: Schema.optionalKey(Schema.String),
          excludeGarbageTime: Schema.optionalKey(Schema.Boolean),
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerGamePPASchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPlayersSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2013)),
          ),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
          playerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          threshold: Schema.optionalKey(Schema.String),
          excludeGarbageTime: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonPPASchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaPredicted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          down: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ),
          distance: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(99),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PredictedPointsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPpaTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          ),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          excludeGarbageTime: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamPPASchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
