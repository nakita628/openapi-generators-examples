import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetInventoryResultSchema,
  InventoryAggregatorListSchema,
  InventoryFilterListSchema,
  ResultAttributeListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetInventoryRouter = t.router({
  postXAmzTargetAmazonSSMGetInventory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(InventoryFilterListSchema).and(
          type('unknown').describe(
            'One or more filters. Use a filter to return a more specific list of results.',
          ),
        ),
        'Aggregators?': type(InventoryAggregatorListSchema).and(
          type('unknown').describe(
            'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
          ),
        ),
        'ResultAttributes?': type(ResultAttributeListSchema).and(
          type('unknown').describe('The list of inventory item types to return.'),
        ),
      }),
    )
    .output(GetInventoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
