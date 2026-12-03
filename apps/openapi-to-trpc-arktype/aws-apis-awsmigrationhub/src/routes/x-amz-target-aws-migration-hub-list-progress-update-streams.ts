import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListProgressUpdateStreamsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListProgressUpdateStreamsRouter = t.router({
  postXAmzTargetAWSMigrationHubListProgressUpdateStreams: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListProgressUpdateStreamsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
