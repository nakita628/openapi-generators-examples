import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListOperationsResponseSchema,
  ListOperationsSortAttributeNameSchema,
  OperationStatusListSchema,
  OperationTypeListSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListOperationsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListOperations: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        'SubmittedSince?': type(TimestampSchema).and(
          type('unknown').describe(
            'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
        'Status?': type(OperationStatusListSchema).and(
          type('unknown').describe(' The status of the operations. '),
        ),
        'Type?': type(OperationTypeListSchema).and(
          type('unknown').describe(' An arrays of the domains operation types. '),
        ),
        'SortBy?': type(ListOperationsSortAttributeNameSchema).and(
          type('unknown').describe(' The sort type for returned values. '),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            ' The sort order ofr returned values, either ascending or descending. ',
          ),
        ),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
