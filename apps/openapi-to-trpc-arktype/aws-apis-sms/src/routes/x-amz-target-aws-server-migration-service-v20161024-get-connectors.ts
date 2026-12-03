import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetConnectorsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetConnectors: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(GetConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
