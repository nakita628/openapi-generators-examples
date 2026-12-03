import { initTRPC, TRPCError } from '@trpc/server'
import { GetQueryResultsRequestSchema, GetQueryResultsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetQueryResultsRouter = t.router({
  postXAmzTargetLogs20140328GetQueryResults: t.procedure
    .input(GetQueryResultsRequestSchema)
    .output(GetQueryResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
