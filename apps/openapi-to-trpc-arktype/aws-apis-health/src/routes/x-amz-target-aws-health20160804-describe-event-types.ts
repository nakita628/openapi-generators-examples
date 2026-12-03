import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeEventTypesResponseSchema,
  EventTypeFilterSchema,
  LocaleSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventTypesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventTypes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filter?': type(EventTypeFilterSchema).and(
          type('unknown').describe('Values to narrow the results returned.'),
        ),
        'locale?': type(LocaleSchema).and(
          type('unknown').describe(
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
          ),
        ),
      }),
    )
    .output(DescribeEventTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
