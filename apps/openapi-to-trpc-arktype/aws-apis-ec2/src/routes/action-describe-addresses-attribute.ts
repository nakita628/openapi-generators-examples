import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAddressesAttributeRouter = t.router({
  getActionDescribeAddressesAttribute: t.procedure
    .input(
      type({
        'AllocationId?': type(type(AllocationIdSchema).and('unknown')).array(),
        'Attribute?': "'domain-name'",
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'DryRun?': 'boolean',
        Action: "'DescribeAddressesAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAddressesAttribute: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAddressesAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
