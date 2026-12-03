import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMigrationTasksResultSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListMigrationTasksRouter = t.router({
  postXAmzTargetAWSMigrationHubListMigrationTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ResourceName?': type(ResourceNameSchema).and(
          type('unknown').describe('Filter migration tasks by discovered resource name.'),
        ),
      }),
    )
    .output(ListMigrationTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
