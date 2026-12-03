import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWebACLRequestSchema, UpdateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateWebACL: t.procedure
    .input(UpdateWebACLRequestSchema)
    .output(UpdateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
