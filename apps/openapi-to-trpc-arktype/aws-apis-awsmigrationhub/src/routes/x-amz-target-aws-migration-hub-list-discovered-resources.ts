import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListDiscoveredResourcesResultSchema,
  MigrationTaskNameSchema,
  ProgressUpdateStreamSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListDiscoveredResourcesRouter = t.router({
  postXAmzTargetAWSMigrationHubListDiscoveredResources: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
          type('unknown').describe('The name of the ProgressUpdateStream.'),
        ),
        MigrationTaskName: type(MigrationTaskNameSchema).and(
          type('unknown').describe(
            'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
          ),
        ),
      }),
    )
    .output(ListDiscoveredResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
