import { t, type UnwrapSchema } from 'elysia'
import { ScrapeOptionsSchema } from '../../components/schemas'

export const BatchModel = {
  scrapeAndExtractFromUrlsBody: t.Intersect([
    t.Object({
      urls: t.Array(t.String({ format: 'uri', description: 'The URL to scrape' })),
      webhook: t.Optional(
        t.Object(
          {
            url: t.String({
              description:
                'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
            }),
            headers: t.Optional(
              t.Record(t.String(), t.String(), {
                description: 'Headers to send to the webhook URL.',
              }),
            ),
            metadata: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Custom metadata that will be included in all webhook payloads for this crawl',
                },
              ),
            ),
            events: t.Optional(
              t.Array(
                t.UnionEnum(['completed', 'page', 'failed', 'started'], { default: undefined }),
                {
                  description:
                    'Type of events that should be sent to the webhook URL. (default: all)',
                },
              ),
            ),
          },
          { description: 'A webhook specification object.' },
        ),
      ),
      maxConcurrency: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
        }),
      ),
      ignoreInvalidURLs: t.Optional(
        t.Boolean({
          description:
            'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
          default: true,
        }),
      ),
    }),
    ScrapeOptionsSchema,
    t.Object({
      zeroDataRetention: t.Optional(
        t.Boolean({
          description:
            'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
          default: false,
        }),
      ),
    }),
  ]),
  scrapeAndExtractFromUrlsResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  scrapeAndExtractFromUrlsResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  scrapeAndExtractFromUrlsResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  getBatchScrapeStatusParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBatchScrapeStatusResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  getBatchScrapeStatusResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  getBatchScrapeStatusResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  cancelBatchScrapeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  cancelBatchScrapeResponse200: t.Object({
    status: t.Optional(t.Literal('cancelled', { example: 'cancelled' })),
  }),
  cancelBatchScrapeResponse404: t.Object({
    error: t.Optional(t.String({ example: 'Batch scrape job not found.' })),
  }),
  cancelBatchScrapeResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  getBatchScrapeErrorsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getBatchScrapeErrorsResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  getBatchScrapeErrorsResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  getBatchScrapeErrorsResponse500: t.Object({
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
} as const

export type BatchModel = { [k in keyof typeof BatchModel]: UnwrapSchema<(typeof BatchModel)[k]> }
