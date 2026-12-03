import { initTRPC, TRPCError } from '@trpc/server'
import { CreateByteMatchSetRequestSchema, CreateByteMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateByteMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateByteMatchSet: t.procedure
    .input(CreateByteMatchSetRequestSchema)
    .output(CreateByteMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
