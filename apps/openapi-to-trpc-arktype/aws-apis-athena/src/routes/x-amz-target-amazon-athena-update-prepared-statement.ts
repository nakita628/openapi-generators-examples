import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePreparedStatementInputSchema,
  UpdatePreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdatePreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaUpdatePreparedStatement: t.procedure
    .input(UpdatePreparedStatementInputSchema)
    .output(UpdatePreparedStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
