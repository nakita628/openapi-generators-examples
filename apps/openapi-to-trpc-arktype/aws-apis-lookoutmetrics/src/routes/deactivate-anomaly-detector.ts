import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeactivateAnomalyDetectorRouter = t.router({
  postDeactivateAnomalyDetector: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      }),
    )
    .output(DeactivateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
