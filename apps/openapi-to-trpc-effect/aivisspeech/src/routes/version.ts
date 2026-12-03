import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
