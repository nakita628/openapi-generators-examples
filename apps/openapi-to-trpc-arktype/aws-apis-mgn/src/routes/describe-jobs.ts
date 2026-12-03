import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeJobsRequestFiltersJobIDsSchema,
  DescribeJobsResponseSchema,
  ISO8601DatetimeStringSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeJobsRouter = t.router({
  postDescribeJobs: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'fromDate?': type(ISO8601DatetimeStringSchema).and(
            type('unknown').describe('Request to describe Job log filters by date.'),
          ),
          'jobIDs?': type(DescribeJobsRequestFiltersJobIDsSchema).and(
            type('unknown').describe('Request to describe Job log filters by job ID.'),
          ),
          'toDate?': type(ISO8601DatetimeStringSchema).and(
            type('unknown').describe('Request to describe job log items by last date.'),
          ),
        }).describe('Request to describe Job log filters.'),
      }),
    )
    .output(DescribeJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
