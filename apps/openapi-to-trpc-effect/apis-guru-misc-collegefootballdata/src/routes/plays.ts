import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PlaySchema } from '../components'

const t = initTRPC.create()

export const playsRouter = t.router({
  getPlays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          week: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(16),
          ),
          team: Schema.optionalKey(Schema.String),
          offense: Schema.optionalKey(Schema.String),
          defense: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          offenseConference: Schema.optionalKey(Schema.String),
          defenseConference: Schema.optionalKey(Schema.String),
          playType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          classification: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlaySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
