import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeAnomalyDetectionExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectionExecutionsRouter = t.router({
  postDescribeAnomalyDetectionExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        'Timestamp?': type('string')
          .and(
            /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
          )
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('The timestamp of the anomaly detection job.'),
      }),
    )
    .output(DescribeAnomalyDetectionExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
