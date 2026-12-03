import { initTRPC, TRPCError } from '@trpc/server'
import { CreateIPSetRequestSchema, CreateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateIPSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateIPSet: t.procedure
    .input(CreateIPSetRequestSchema)
    .output(CreateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
