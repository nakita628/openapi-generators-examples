import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOperationsResponseSchema, OperationFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListOperationsRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListOperations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(OperationFiltersSchema).and(
          type('unknown').describe(
            '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
          ),
        ),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
