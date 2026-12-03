import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteThesaurusRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteThesaurusRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteThesaurus: t.procedure
    .input(DeleteThesaurusRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
