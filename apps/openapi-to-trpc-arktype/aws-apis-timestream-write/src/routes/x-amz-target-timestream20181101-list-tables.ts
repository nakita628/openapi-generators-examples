import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTablesResponseSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListTablesRouter = t.router({
  postXAmzTargetTimestream20181101ListTables: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DatabaseName?': type(ResourceNameSchema).and(
          type('unknown').describe('The name of the Timestream database.'),
        ),
      }),
    )
    .output(ListTablesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
