import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupSummariesRouter = t.router({
  postListAnomalyGroupSummaries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        SensitivityThreshold: type('number.integer >= 0 & number.integer <= 100').describe(
          'The minimum severity score for inclusion in the output.',
        ),
      }),
    )
    .output(ListAnomalyGroupSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
