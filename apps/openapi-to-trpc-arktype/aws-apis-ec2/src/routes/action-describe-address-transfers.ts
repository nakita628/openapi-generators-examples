import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressTransfersRouter = t.router({
  getActionDescribeAddressTransfers: t.procedure
    .input(
      type({
        'AllocationId?': type(type(AllocationIdSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'DryRun?': 'boolean',
        Action: "'DescribeAddressTransfers'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddressTransfers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAddressTransfers'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
