import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ReservedInstancesModificationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesModificationsRouter = t.router({
  getActionDescribeReservedInstancesModifications: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'ReservedInstancesModificationId?': type(
          type(ReservedInstancesModificationIdSchema).and('unknown'),
        ).array(),
        'NextToken?': 'string',
        Action: "'DescribeReservedInstancesModifications'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstancesModifications: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        Action: "'DescribeReservedInstancesModifications'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
