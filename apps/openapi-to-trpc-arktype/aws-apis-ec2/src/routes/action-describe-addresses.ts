import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationIdSchema, FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressesRouter = t.router({
  getActionDescribeAddresses: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'PublicIp?': type(type(StringSchema).and('unknown')).array(),
        'AllocationId?': type(type(AllocationIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeAddresses'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddresses: t.procedure
    .input(type({ Action: "'DescribeAddresses'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
