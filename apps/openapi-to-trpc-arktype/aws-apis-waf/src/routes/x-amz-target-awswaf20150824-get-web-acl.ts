import { initTRPC, TRPCError } from '@trpc/server'
import { GetWebACLRequestSchema, GetWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetWebACLRouter = t.router({
  postXAmzTargetAWSWAF20150824GetWebACL: t.procedure
    .input(GetWebACLRequestSchema)
    .output(GetWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
