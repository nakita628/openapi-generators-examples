import { initTRPC, TRPCError } from '@trpc/server'
import { GetPreparedStatementInputSchema, GetPreparedStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetPreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaGetPreparedStatement: t.procedure
    .input(GetPreparedStatementInputSchema)
    .output(GetPreparedStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
