import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateWebACLRequestSchema, UpdateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateWebACL: t.procedure
    .input(UpdateWebACLRequestSchema)
    .output(UpdateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
