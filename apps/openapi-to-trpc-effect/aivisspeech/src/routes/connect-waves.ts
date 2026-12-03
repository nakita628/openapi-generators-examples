import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const connectWavesRouter = t.router({
  postConnectWaves: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
