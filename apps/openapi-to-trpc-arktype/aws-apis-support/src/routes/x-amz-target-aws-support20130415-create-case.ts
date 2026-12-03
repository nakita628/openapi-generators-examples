import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCaseRequestSchema, CreateCaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415CreateCaseRouter = t.router({
  postXAmzTargetAWSSupport20130415CreateCase: t.procedure
    .input(CreateCaseRequestSchema)
    .output(CreateCaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
