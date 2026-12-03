import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateByteMatchSetRequestSchema, UpdateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateByteMatchSet: t.procedure
    .input(UpdateByteMatchSetRequestSchema)
    .output(UpdateByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
