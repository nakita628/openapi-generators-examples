import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeEventsForOrganizationResponseSchema,
  LocaleSchema,
  OrganizationEventFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventsForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventsForOrganization: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filter?': type(OrganizationEventFilterSchema).and(
          type('unknown').describe('Values to narrow the results returned.'),
        ),
        'locale?': type(LocaleSchema).and(
          type('unknown').describe(
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
          ),
        ),
      }),
    )
    .output(DescribeEventsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
