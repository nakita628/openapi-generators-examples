import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

const t = initTRPC.create()

export const playRouter = t.router({
  getPlayStatTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayStatTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayStats: t.procedure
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
          gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          athleteId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          statTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          seasonType: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayStatSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
