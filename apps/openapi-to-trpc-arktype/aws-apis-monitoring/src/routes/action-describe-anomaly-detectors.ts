import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnomalyDetectorTypeSchema, DimensionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAnomalyDetectorsRouter = t.router({
  getActionDescribeAnomalyDetectors: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1',
        'Namespace?': type('string')
          .and(/[^:].*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MetricName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Dimensions?': type(type(DimensionSchema).array()).and(type('unknown[] <= 30')),
        'AnomalyDetectorTypes?': type(type(AnomalyDetectorTypeSchema).array()).and(
          type('unknown[] <= 2'),
        ),
        Action: "'DescribeAnomalyDetectors'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAnomalyDetectors: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAnomalyDetectors'",
        Version: "'2010-08-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
