import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BoxScoreSchema } from '../components'

const t = initTRPC.create()

export const gameRouter = t.router({
  getGameBoxAdvanced: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ gameId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
