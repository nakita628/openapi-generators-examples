import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsGameAdvanced: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          team: Schema.optionalKey(Schema.String),
          opponent: Schema.optionalKey(Schema.String),
          excludeGarbageTime: Schema.optionalKey(Schema.Boolean),
          seasonType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdvancedGameStatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsPlayerSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt()),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          startWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          endWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          seasonType: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonStatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          ),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          startWeek: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          endWeek: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSeasonStatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsSeasonAdvanced: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          ),
          team: Schema.optionalKey(Schema.String),
          excludeGarbageTime: Schema.optionalKey(Schema.Boolean),
          startWeek: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          endWeek: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdvancedSeasonStatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
