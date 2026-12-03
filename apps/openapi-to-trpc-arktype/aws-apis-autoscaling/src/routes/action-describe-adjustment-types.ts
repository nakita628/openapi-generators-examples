import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeAdjustmentTypesRouter = t.router({
  getActionDescribeAdjustmentTypes: t.procedure
    .input(type({ Action: "'DescribeAdjustmentTypes'", Version: "'2011-01-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAdjustmentTypes: t.procedure
    .input(type({ Action: "'DescribeAdjustmentTypes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
