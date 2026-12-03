import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComplianceResourceIdListSchema,
  ComplianceResourceTypeListSchema,
  ComplianceStringFilterListSchema,
  ListComplianceItemsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListComplianceItemsRouter = t.router({
  postXAmzTargetAmazonSSMListComplianceItems: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ComplianceStringFilterListSchema).and(
          type('unknown').describe(
            'One or more compliance filters. Use a filter to return a more specific list of results.',
          ),
        ),
        'ResourceIds?': type(ComplianceResourceIdListSchema).and(
          type('unknown').describe(
            'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
          ),
        ),
        'ResourceTypes?': type(ComplianceResourceTypeListSchema).and(
          type('unknown').describe(
            'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
          ),
        ),
      }),
    )
    .output(ListComplianceItemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
