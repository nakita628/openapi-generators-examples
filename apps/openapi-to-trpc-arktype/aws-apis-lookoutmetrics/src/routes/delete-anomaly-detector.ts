import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAnomalyDetectorRouter = t.router({
  postDeleteAnomalyDetector: t.procedure
    .input(
      type({
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the detector to delete.'),
      }),
    )
    .output(DeleteAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
