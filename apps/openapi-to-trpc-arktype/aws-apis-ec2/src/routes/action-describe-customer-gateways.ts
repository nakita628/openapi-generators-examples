import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCustomerGatewaysRouter = t.router({
  getActionDescribeCustomerGateways: t.procedure
    .input(
      type({
        'CustomerGatewayId?': type(type(CustomerGatewayIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeCustomerGateways'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCustomerGateways: t.procedure
    .input(type({ Action: "'DescribeCustomerGateways'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
