import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateWebACLRequestSchema, DisassociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DisassociateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DisassociateWebACL: t.procedure
    .input(DisassociateWebACLRequestSchema)
    .output(DisassociateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
