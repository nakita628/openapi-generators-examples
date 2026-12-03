import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateScheduledQueryRequestSchema,
  CreateScheduledQueryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateScheduledQueryRouter = t.router({
  postXAmzTargetTimestream20181101CreateScheduledQuery: t.procedure
    .input(CreateScheduledQueryRequestSchema)
    .output(CreateScheduledQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
