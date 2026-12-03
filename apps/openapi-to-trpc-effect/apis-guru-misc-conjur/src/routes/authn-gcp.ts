import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authnGcpRouter = t.router({
  postAuthnGcpAccountAuthenticate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnGcpAccountStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
