import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LivePlayByPlaySchema } from '../components'

const t = initTRPC.create()

export const liveRouter = t.router({
  getLivePlays: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(LivePlayByPlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
