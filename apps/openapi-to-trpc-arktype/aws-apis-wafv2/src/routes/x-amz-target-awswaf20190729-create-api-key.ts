import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAPIKeyRequestSchema, CreateAPIKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateAPIKeyRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateAPIKey: t.procedure
    .input(CreateAPIKeyRequestSchema)
    .output(CreateAPIKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
