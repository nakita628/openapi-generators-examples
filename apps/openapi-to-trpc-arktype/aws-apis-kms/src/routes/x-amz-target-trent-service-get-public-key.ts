import { initTRPC, TRPCError } from '@trpc/server'
import { GetPublicKeyRequestSchema, GetPublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetPublicKeyRouter = t.router({
  postXAmzTargetTrentServiceGetPublicKey: t.procedure
    .input(GetPublicKeyRequestSchema)
    .output(GetPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
