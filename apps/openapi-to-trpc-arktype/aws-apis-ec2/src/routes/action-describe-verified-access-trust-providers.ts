import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessTrustProviderIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessTrustProvidersRouter = t.router({
  getActionDescribeVerifiedAccessTrustProviders: t.procedure
    .input(
      type({
        'VerifiedAccessTrustProviderId?': type(
          type(VerifiedAccessTrustProviderIdSchema).and('unknown'),
        ).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 200',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVerifiedAccessTrustProviders'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessTrustProviders: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVerifiedAccessTrustProviders'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
