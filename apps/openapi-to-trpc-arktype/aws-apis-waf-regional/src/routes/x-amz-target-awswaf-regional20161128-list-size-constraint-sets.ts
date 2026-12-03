import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSizeConstraintSetsRequestSchema,
  ListSizeConstraintSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListSizeConstraintSets: t.procedure
    .input(ListSizeConstraintSetsRequestSchema)
    .output(ListSizeConstraintSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
