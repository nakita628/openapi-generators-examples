import { initTRPC, TRPCError } from '@trpc/server'
import { ListGlobalTablesInputSchema, ListGlobalTablesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListGlobalTablesRouter = t.router({
  postXAmzTargetDynamoDB20120810ListGlobalTables: t.procedure
    .input(ListGlobalTablesInputSchema)
    .output(ListGlobalTablesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
