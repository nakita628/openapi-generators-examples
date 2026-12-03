import { initTRPC, TRPCError } from '@trpc/server'
import { ListIPSetsRequestSchema, ListIPSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListIPSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListIPSets: t.procedure
    .input(ListIPSetsRequestSchema)
    .output(ListIPSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
