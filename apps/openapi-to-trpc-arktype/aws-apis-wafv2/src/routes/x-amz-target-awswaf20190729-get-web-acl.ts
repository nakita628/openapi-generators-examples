import { initTRPC, TRPCError } from '@trpc/server'
import { GetWebACLRequestSchema, GetWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729GetWebACL: t.procedure
    .input(GetWebACLRequestSchema)
    .output(GetWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
