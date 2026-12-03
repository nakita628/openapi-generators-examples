import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CarrierGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCarrierGatewaysRouter = t.router({
  getActionDescribeCarrierGateways: t.procedure
    .input(
      type({
        'CarrierGatewayId?': type(CarrierGatewayIdSchema).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeCarrierGateways'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCarrierGateways: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeCarrierGateways'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
