import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sdkDownloadRouter = t.router({
  getSdkDownloadType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
