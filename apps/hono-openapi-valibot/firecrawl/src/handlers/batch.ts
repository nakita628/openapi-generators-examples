import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ScrapeOptionsSchema,
  CrawlErrorsResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  BatchScrapeResponseObjSchema,
} from '../components'

export const batchHandler = new Hono()
  .post(
    '/batch/scrape',
    describeRoute({
      summary: 'Scrape multiple URLs and optionally extract information using an LLM',
      operationId: 'scrapeAndExtractFromUrls',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(BatchScrapeResponseObjSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.intersect([
        v.object({
          urls: v.array(v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to scrape'))),
          webhook: v.optional(
            v.pipe(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                  ),
                ),
                headers: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Headers to send to the webhook URL.'),
                  ),
                ),
                metadata: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                    ),
                  ),
                ),
                events: v.optional(
                  v.pipe(
                    v.array(v.picklist(['completed', 'page', 'failed', 'started'])),
                    v.description(
                      'Type of events that should be sent to the webhook URL. (default: all)',
                    ),
                  ),
                ),
              }),
              v.description('A webhook specification object.'),
            ),
          ),
          maxConcurrency: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              ),
            ),
          ),
          ignoreInvalidURLs: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
            ),
          ),
        }),
        ScrapeOptionsSchema,
        v.object({
          zeroDataRetention: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batch/scrape/:id',
    describeRoute({
      summary: 'Get the status of a batch scrape job',
      operationId: 'getBatchScrapeStatus',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(BatchScrapeStatusResponseObjSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batch/scrape/:id',
    describeRoute({
      summary: 'Cancel a batch scrape job',
      operationId: 'cancelBatchScrape',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful cancellation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(v.literal('cancelled'), v.metadata({ examples: ['cancelled'] })),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Batch scrape job not found',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Batch scrape job not found.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batch/scrape/:id/errors',
    describeRoute({
      summary: 'Get the errors of a batch scrape job',
      operationId: 'getBatchScrapeErrors',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(CrawlErrorsResponseObjSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
