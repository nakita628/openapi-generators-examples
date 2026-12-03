import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDisableMetricsCollectionRouter = t.router({
  getActionDisableMetricsCollection: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Metrics?': type(XmlStringMaxLen255Schema).array(),
        Action: "'DisableMetricsCollection'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableMetricsCollection: t.procedure
    .input(type({ Action: "'DisableMetricsCollection'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
