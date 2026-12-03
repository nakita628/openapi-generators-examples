import { initTRPC, TRPCError } from '@trpc/server'
import { ListIPSetsRequestSchema, ListIPSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListIPSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListIPSets: t.procedure
    .input(ListIPSetsRequestSchema)
    .output(ListIPSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
