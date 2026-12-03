import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribePendingMaintenanceActionsRouter = t.router({
  getActionDescribePendingMaintenanceActions: t.procedure
    .input(
      type({
        'ResourceIdentifier?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'Marker?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribePendingMaintenanceActions'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePendingMaintenanceActions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribePendingMaintenanceActions'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
