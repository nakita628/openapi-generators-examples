import { initTRPC, TRPCError } from '@trpc/server'
import { ListXssMatchSetsRequestSchema, ListXssMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListXssMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListXssMatchSets: t.procedure
    .input(ListXssMatchSetsRequestSchema)
    .output(ListXssMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
