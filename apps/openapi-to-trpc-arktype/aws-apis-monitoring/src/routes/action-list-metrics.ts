import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DimensionFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListMetricsRouter = t.router({
  getActionListMetrics: t.procedure
    .input(
      type({
        'Namespace?': type('string')
          .and(/[^:].*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MetricName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Dimensions?': type(type(DimensionFilterSchema).array()).and(type('unknown[] <= 10')),
        'NextToken?': 'string',
        'RecentlyActive?': "'PT3H'",
        'IncludeLinkedAccounts?': 'boolean',
        'OwningAccount?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: "'ListMetrics'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMetrics: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListMetrics'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
