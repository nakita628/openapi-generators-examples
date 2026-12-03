import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchScrapeResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  ScrapeOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchScrape: t.procedure
    .input(
      type(
        type(
          type({
            urls: type(type('string.url').describe('The URL to scrape')).array(),
            'webhook?': type({
              url: type('string').describe(
                'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
              ),
              'headers?': type({ '[string]': 'string' }).describe(
                'Headers to send to the webhook URL.',
              ),
              'metadata?': type('unknown').describe(
                'Custom metadata that will be included in all webhook payloads for this crawl',
              ),
              'events?': type("'completed' | 'page' | 'failed' | 'started'")
                .array()
                .describe('Type of events that should be sent to the webhook URL. (default: all)'),
            }).describe('A webhook specification object.'),
            'maxConcurrency?': type('number.integer').describe(
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
            ),
            'ignoreInvalidURLs?': type('boolean').describe(
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
            ),
          }),
        ).and(ScrapeOptionsSchema),
      ).and(
        type({
          'zeroDataRetention?': type('boolean').describe(
            'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
          ),
        }),
      ),
    )
    .output(BatchScrapeResponseObjSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchScrapeId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(BatchScrapeStatusResponseObjSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchScrapeId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'status?': "'cancelled'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchScrapeIdErrors: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CrawlErrorsResponseObjSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
