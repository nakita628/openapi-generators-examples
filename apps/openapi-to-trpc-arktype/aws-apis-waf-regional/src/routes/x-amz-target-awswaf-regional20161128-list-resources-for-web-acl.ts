import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListResourcesForWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListResourcesForWebACL: t.procedure
    .input(ListResourcesForWebACLRequestSchema)
    .output(ListResourcesForWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
