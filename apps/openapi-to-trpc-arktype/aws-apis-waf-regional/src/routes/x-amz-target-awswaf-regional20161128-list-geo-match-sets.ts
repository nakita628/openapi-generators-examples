import { initTRPC, TRPCError } from '@trpc/server'
import { ListGeoMatchSetsRequestSchema, ListGeoMatchSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListGeoMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListGeoMatchSets: t.procedure
    .input(ListGeoMatchSetsRequestSchema)
    .output(ListGeoMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
