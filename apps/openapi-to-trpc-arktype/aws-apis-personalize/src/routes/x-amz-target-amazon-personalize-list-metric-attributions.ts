import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListMetricAttributionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListMetricAttributionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListMetricAttributions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'datasetGroupArn?': type(ArnSchema).and(
          type('unknown').describe(
            "The metric attributions' dataset group Amazon Resource Name (ARN).",
          ),
        ),
      }),
    )
    .output(ListMetricAttributionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
