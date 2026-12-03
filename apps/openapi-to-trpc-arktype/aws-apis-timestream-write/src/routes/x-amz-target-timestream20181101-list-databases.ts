import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDatabasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListDatabasesRouter = t.router({
  postXAmzTargetTimestream20181101ListDatabases: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
