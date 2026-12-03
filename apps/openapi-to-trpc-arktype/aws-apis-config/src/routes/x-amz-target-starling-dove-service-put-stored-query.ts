import { initTRPC, TRPCError } from '@trpc/server'
import { PutStoredQueryRequestSchema, PutStoredQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutStoredQueryRouter = t.router({
  postXAmzTargetStarlingDoveServicePutStoredQuery: t.procedure
    .input(PutStoredQueryRequestSchema)
    .output(PutStoredQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
