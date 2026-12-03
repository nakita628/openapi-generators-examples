import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessEndpointsRouter = t.router({
  getActionDescribeVerifiedAccessEndpoints: t.procedure
    .input(
      type({
        'VerifiedAccessEndpointId?': type(
          type(VerifiedAccessEndpointIdSchema).and('unknown'),
        ).array(),
        'VerifiedAccessInstanceId?': 'string',
        'VerifiedAccessGroupId?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVerifiedAccessEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessEndpoints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVerifiedAccessEndpoints'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
