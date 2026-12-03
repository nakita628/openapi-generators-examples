import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationIdsSchema, ListApplicationStatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListApplicationStatesRouter = t.router({
  postXAmzTargetAWSMigrationHubListApplicationStates: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ApplicationIds?': type(ApplicationIdsSchema).and(
          type('unknown').describe(
            'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
          ),
        ),
      }),
    )
    .output(ListApplicationStatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
