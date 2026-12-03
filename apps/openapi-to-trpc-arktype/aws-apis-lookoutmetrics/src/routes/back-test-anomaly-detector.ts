import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BackTestAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const BackTestAnomalyDetectorRouter = t.router({
  postBackTestAnomalyDetector: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      }),
    )
    .output(BackTestAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
