import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectorRouter = t.router({
  postDescribeAnomalyDetector: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to describe.'),
      }),
    )
    .output(DescribeAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
