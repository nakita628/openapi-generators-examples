import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { GameLinesSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
          team: Schema.optionalKey(Schema.String),
          home: Schema.optionalKey(Schema.String),
          away: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GameLinesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
