import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScoreboardGameSchema } from '../components'

const t = initTRPC.create()

export const scoreboardRouter = t.router({
  getScoreboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          classification: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreboardGameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
