import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoDetectionS3SourceConfigSchema,
  DetectMetricSetConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const DetectMetricSetConfigRouter = t.router({
  postDetectMetricSetConfig: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('An anomaly detector ARN.'),
        AutoDetectionMetricSource: type({
          'S3SourceConfig?': type(AutoDetectionS3SourceConfigSchema).and(
            type('unknown').describe("The source's source config."),
          ),
        }).describe('An auto detection metric source.'),
      }),
    )
    .output(DetectMetricSetConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
