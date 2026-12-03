import { initTRPC, TRPCError } from '@trpc/server'
import { PrepareQueryRequestSchema, PrepareQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101PrepareQueryRouter = t.router({
  postXAmzTargetTimestream20181101PrepareQuery: t.procedure
    .input(PrepareQueryRequestSchema)
    .output(PrepareQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
