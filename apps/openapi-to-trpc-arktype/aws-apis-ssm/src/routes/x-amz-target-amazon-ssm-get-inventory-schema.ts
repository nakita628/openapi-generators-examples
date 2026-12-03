import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AggregatorSchemaOnlySchema,
  GetInventorySchemaResultSchema,
  InventoryItemTypeNameFilterSchema,
  IsSubTypeSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetInventorySchemaRouter = t.router({
  postXAmzTargetAmazonSSMGetInventorySchema: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'TypeName?': type(InventoryItemTypeNameFilterSchema).and(
          type('unknown').describe('The type of inventory item to return.'),
        ),
        'Aggregator?': type(AggregatorSchemaOnlySchema).and(
          type('unknown').describe(
            'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
          ),
        ),
        'SubType?': type(IsSubTypeSchemaSchema).and(
          type('unknown').describe('Returns the sub-type schema for a specified inventory type.'),
        ),
      }),
    )
    .output(GetInventorySchemaResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
