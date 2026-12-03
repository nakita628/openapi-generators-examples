import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetOpsSummaryResultSchema,
  OpsAggregatorListSchema,
  OpsFilterListSchema,
  OpsResultAttributeListSchema,
  ResourceDataSyncNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetOpsSummaryRouter = t.router({
  postXAmzTargetAmazonSSMGetOpsSummary: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SyncName?': type(ResourceDataSyncNameSchema).and(
          type('unknown').describe('Specify the name of a resource data sync to get.'),
        ),
        'Filters?': type(OpsFilterListSchema).and(
          type('unknown').describe('Optional filters used to scope down the returned OpsData. '),
        ),
        'Aggregators?': type(OpsAggregatorListSchema).and(
          type('unknown').describe(
            'Optional aggregators that return counts of OpsData based on one or more expressions.',
          ),
        ),
        'ResultAttributes?': type(OpsResultAttributeListSchema).and(
          type('unknown').describe('The OpsData data type to return.'),
        ),
      }),
    )
    .output(GetOpsSummaryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
