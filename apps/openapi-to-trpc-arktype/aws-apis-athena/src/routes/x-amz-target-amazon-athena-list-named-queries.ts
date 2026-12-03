import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListNamedQueriesOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNamedQueriesRouter = t.router({
  postXAmzTargetAmazonAthenaListNamedQueries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'WorkGroup?': type(WorkGroupNameSchema).and(
          type('unknown').describe(
            'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
          ),
        ),
      }),
    )
    .output(ListNamedQueriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
