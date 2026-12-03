import { initTRPC, TRPCError } from '@trpc/server'
import { CancelStatementRequestSchema, CancelStatementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataCancelStatementRouter = t.router({
  postXAmzTargetRedshiftDataCancelStatement: t.procedure
    .input(CancelStatementRequestSchema)
    .output(CancelStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
