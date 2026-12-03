import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeSubscriptionFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeSubscriptionFiltersRouter = t.router({
  postXAmzTargetLogs20140328DescribeSubscriptionFilters: t.procedure
    .input(
      type({
        'limit?': 'string',
        'nextToken?': 'string',
        logGroupName: type(LogGroupNameSchema).and(
          type('unknown').describe('The name of the log group.'),
        ),
        'filterNamePrefix?': type(FilterNameSchema).and(
          type('unknown').describe(
            "The prefix to match. If you don't specify a value, no prefix filter is applied.",
          ),
        ),
      }),
    )
    .output(DescribeSubscriptionFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
