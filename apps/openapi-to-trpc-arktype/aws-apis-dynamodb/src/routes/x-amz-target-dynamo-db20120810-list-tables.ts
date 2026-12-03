import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTablesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListTablesRouter = t.router({
  postXAmzTargetDynamoDB20120810ListTables: t.procedure
    .input(type({ 'Limit?': 'string', 'ExclusiveStartTableName?': 'string' }))
    .output(ListTablesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
