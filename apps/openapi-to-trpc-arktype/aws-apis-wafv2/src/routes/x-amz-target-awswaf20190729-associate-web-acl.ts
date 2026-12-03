import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateWebACLRequestSchema, AssociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729AssociateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729AssociateWebACL: t.procedure
    .input(AssociateWebACLRequestSchema)
    .output(AssociateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
