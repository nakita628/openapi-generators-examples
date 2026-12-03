import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAnomalyGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const GetAnomalyGroupRouter = t.router({
  postGetAnomalyGroup: t.procedure
    .input(
      type({
        AnomalyGroupId: type('string')
          .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The ID of the anomaly group.'),
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      }),
    )
    .output(GetAnomalyGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
