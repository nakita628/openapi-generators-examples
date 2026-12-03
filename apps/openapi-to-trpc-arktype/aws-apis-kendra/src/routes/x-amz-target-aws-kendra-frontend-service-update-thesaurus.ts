import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateThesaurusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateThesaurus: t.procedure
    .input(UpdateThesaurusRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
