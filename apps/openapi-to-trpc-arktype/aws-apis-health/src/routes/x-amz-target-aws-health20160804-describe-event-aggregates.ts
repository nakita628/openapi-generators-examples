import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeEventAggregatesResponseSchema,
  EventAggregateFieldSchema,
  EventFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventAggregatesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventAggregates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filter?': type(EventFilterSchema).and(
          type('unknown').describe('Values to narrow the results returned.'),
        ),
        aggregateField: type(EventAggregateFieldSchema).and(
          type('unknown').describe(
            'The only currently supported value is <code>eventTypeCategory</code>.',
          ),
        ),
      }),
    )
    .output(DescribeEventAggregatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
