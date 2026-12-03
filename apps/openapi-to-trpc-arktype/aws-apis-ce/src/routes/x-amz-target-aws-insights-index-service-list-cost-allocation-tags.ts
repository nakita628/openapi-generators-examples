import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CostAllocationTagKeyListSchema,
  CostAllocationTagStatusSchema,
  CostAllocationTagTypeSchema,
  ListCostAllocationTagsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListCostAllocationTagsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceListCostAllocationTags: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Status?': type(CostAllocationTagStatusSchema).and(
          type('unknown').describe(
            'The status of cost allocation tag keys that are returned for this request. ',
          ),
        ),
        'TagKeys?': type(CostAllocationTagKeyListSchema).and(
          type('unknown').describe(
            'The list of cost allocation tag keys that are returned for this request. ',
          ),
        ),
        'Type?': type(CostAllocationTagTypeSchema).and(
          type('unknown').describe(
            'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
          ),
        ),
      }),
    )
    .output(ListCostAllocationTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
