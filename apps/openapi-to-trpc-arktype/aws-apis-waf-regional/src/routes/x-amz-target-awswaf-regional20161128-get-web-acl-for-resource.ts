import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetWebACLForResourceRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetWebACLForResource: t.procedure
    .input(GetWebACLForResourceRequestSchema)
    .output(GetWebACLForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
