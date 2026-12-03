import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWebACLRequestSchema, UpdateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateWebACL: t.procedure
    .input(UpdateWebACLRequestSchema)
    .output(UpdateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
