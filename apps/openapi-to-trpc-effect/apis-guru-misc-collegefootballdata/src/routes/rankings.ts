import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RankingWeekSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1936)),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RankingWeekSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
