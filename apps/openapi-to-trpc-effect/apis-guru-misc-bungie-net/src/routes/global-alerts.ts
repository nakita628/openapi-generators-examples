import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const GlobalAlertsRouter = t.router({
  getGlobalAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ includestreaming: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
