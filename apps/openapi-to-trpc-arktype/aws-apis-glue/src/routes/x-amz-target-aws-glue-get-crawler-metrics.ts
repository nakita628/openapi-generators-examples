import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CrawlerNameListSchema, GetCrawlerMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlerMetricsRouter = t.router({
  postXAmzTargetAWSGlueGetCrawlerMetrics: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CrawlerNameList?': type(CrawlerNameListSchema).and(
          type('unknown').describe(
            'A list of the names of crawlers about which to retrieve metrics.',
          ),
        ),
      }),
    )
    .output(GetCrawlerMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
