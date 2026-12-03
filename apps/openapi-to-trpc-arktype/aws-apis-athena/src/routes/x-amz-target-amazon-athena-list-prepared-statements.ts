import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPreparedStatementsOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListPreparedStatementsRouter = t.router({
  postXAmzTargetAmazonAthenaListPreparedStatements: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        WorkGroup: type(WorkGroupNameSchema).and(
          type('unknown').describe('The workgroup to list the prepared statements for.'),
        ),
      }),
    )
    .output(ListPreparedStatementsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
