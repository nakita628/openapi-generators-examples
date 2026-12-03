import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUploadTlsCertificate: t.procedure
    .input(type({ certificate: "'ca' | 'cert' | 'key'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
