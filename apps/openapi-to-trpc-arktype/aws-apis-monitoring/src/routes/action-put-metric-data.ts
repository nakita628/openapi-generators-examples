import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetricDatumSchema } from '../components'

const t = initTRPC.create()

export const ActionPutMetricDataRouter = t.router({
  getActionPutMetricData: t.procedure
    .input(
      type({
        Namespace: type('string')
          .and(/[^:].*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        MetricData: type(MetricDatumSchema).array(),
        Action: "'PutMetricData'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricData: t.procedure
    .input(type({ Action: "'PutMetricData'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
