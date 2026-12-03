import { initTRPC, TRPCError } from '@trpc/server'
import { ListAPIKeysRequestSchema, ListAPIKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListAPIKeysRouter = t.router({
  postXAmzTargetAWSWAF20190729ListAPIKeys: t.procedure
    .input(ListAPIKeysRequestSchema)
    .output(ListAPIKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
