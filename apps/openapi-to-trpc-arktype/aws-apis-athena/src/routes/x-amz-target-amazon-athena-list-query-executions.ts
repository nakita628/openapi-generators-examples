import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListQueryExecutionsOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListQueryExecutionsRouter = t.router({
  postXAmzTargetAmazonAthenaListQueryExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'WorkGroup?': type(WorkGroupNameSchema).and(
          type('unknown').describe(
            'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
          ),
        ),
      }),
    )
    .output(ListQueryExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
