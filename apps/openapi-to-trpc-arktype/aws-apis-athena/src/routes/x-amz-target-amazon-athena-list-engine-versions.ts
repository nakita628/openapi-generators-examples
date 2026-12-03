import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEngineVersionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListEngineVersionsRouter = t.router({
  postXAmzTargetAmazonAthenaListEngineVersions: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListEngineVersionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
