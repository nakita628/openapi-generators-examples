import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDataQualityMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataQualityMetricsRouter = t.router({
  postGetDataQualityMetrics: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          ),
        'MetricSetArn?': type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
      }),
    )
    .output(GetDataQualityMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
