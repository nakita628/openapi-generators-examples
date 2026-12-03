import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const logsSocketRouter = t.router({
  getLogsSocketAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
