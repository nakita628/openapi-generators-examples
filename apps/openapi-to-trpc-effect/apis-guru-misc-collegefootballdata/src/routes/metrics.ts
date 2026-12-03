import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlayWPSchema, PregameWPSchema } from '../components'

const t = initTRPC.create()

export const metricsRouter = t.router({
  getMetricsWp: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ gameId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayWPSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetricsWpPregame: t.procedure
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
          seasonType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PregameWPSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
