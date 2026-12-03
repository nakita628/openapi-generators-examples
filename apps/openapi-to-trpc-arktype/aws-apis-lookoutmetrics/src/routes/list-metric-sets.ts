import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMetricSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListMetricSetsRouter = t.router({
  postListMetricSets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'AnomalyDetectorArn?': type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ARN of the anomaly detector containing the metrics sets to list.'),
      }),
    )
    .output(ListMetricSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
