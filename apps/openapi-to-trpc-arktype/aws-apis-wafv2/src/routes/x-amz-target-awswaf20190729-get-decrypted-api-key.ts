import { initTRPC, TRPCError } from '@trpc/server'
import { GetDecryptedAPIKeyRequestSchema, GetDecryptedAPIKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetDecryptedAPIKeyRouter = t.router({
  postXAmzTargetAWSWAF20190729GetDecryptedAPIKey: t.procedure
    .input(GetDecryptedAPIKeyRequestSchema)
    .output(GetDecryptedAPIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
