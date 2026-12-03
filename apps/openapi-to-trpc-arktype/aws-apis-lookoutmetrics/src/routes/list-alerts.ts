import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAlertsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAlertsRouter = t.router({
  postListAlerts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'AnomalyDetectorArn?': type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The ARN of the alert's detector."),
      }),
    )
    .output(ListAlertsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
