import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIPSetRequestSchema, DeleteIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteIPSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteIPSet: t.procedure
    .input(DeleteIPSetRequestSchema)
    .output(DeleteIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
