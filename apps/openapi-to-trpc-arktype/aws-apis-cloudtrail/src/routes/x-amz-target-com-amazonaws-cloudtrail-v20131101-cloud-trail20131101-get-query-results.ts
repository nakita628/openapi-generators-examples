import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventDataStoreArnSchema,
  GetQueryResultsResponseSchema,
  MaxQueryResultsSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResults: t.procedure
      .input(
        type({
          'NextToken?': 'string',
          'EventDataStore?': type(EventDataStoreArnSchema).and(
            type('unknown').describe(
              'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
            ),
          ),
          QueryId: type(UUIDSchema).and(
            type('unknown').describe('The ID of the query for which you want to get results.'),
          ),
          'MaxQueryResults?': type(MaxQueryResultsSchema).and(
            type('unknown').describe(
              'The maximum number of query results to display on a single page.',
            ),
          ),
        }),
      )
      .output(GetQueryResultsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
