import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const ActivateAnomalyDetectorRouter = t.router({
  postActivateAnomalyDetector: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the anomaly detector.'),
      }),
    )
    .output(ActivateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
