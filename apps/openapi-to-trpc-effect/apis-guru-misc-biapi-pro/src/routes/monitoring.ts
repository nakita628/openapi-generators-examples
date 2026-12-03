import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const monitoringRouter = t.router({
  getMonitoring: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
