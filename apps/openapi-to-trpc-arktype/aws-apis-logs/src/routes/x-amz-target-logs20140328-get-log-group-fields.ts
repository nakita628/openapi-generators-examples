import { initTRPC, TRPCError } from '@trpc/server'
import { GetLogGroupFieldsRequestSchema, GetLogGroupFieldsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetLogGroupFieldsRouter = t.router({
  postXAmzTargetLogs20140328GetLogGroupFields: t.procedure
    .input(GetLogGroupFieldsRequestSchema)
    .output(GetLogGroupFieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
