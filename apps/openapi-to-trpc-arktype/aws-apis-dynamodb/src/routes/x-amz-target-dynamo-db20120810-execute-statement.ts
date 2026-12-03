import { initTRPC, TRPCError } from '@trpc/server'
import { ExecuteStatementInputSchema, ExecuteStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ExecuteStatementRouter = t.router({
  postXAmzTargetDynamoDB20120810ExecuteStatement: t.procedure
    .input(ExecuteStatementInputSchema)
    .output(ExecuteStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
