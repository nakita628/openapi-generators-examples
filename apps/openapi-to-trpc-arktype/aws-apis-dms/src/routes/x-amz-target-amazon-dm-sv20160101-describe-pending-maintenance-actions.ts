import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribePendingMaintenanceActionsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'ReplicationInstanceArn?': type(StringSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the replication instance.'),
        ),
        'Filters?': type(FilterListSchema).and(type('unknown').describe('<p/>')),
      }),
    )
    .output(DescribePendingMaintenanceActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
