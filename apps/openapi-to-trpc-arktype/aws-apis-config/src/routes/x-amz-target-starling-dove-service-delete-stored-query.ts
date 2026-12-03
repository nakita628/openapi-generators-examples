import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteStoredQueryRequestSchema, DeleteStoredQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteStoredQueryRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteStoredQuery: t.procedure
    .input(DeleteStoredQueryRequestSchema)
    .output(DeleteStoredQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
