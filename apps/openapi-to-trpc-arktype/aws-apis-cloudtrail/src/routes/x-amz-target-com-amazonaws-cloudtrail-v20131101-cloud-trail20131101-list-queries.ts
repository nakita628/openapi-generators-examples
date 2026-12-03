import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateSchema,
  EventDataStoreArnSchema,
  ListQueriesResponseSchema,
  QueryStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueries: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          EventDataStore: type(EventDataStoreArnSchema).and(
            type('unknown').describe(
              'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
            ),
          ),
          'StartTime?': type(DateSchema).and(
            type('unknown').describe(
              'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
            ),
          ),
          'EndTime?': type(DateSchema).and(
            type('unknown').describe(
              'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
            ),
          ),
          'QueryStatus?': type(QueryStatusSchema).and(
            type('unknown').describe(
              'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
            ),
          ),
        }),
      )
      .output(ListQueriesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
