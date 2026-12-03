import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.object({
            urls: z.array(z.url().meta({ description: 'The URL to scrape' })),
            webhook: z
              .object({
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                  }),
                headers: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Headers to send to the webhook URL.' })
                  .exactOptional(),
                metadata: z
                  .any()
                  .meta({
                    description:
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                  })
                  .exactOptional(),
                events: z
                  .array(z.enum(['completed', 'page', 'failed', 'started']))
                  .meta({
                    description:
                      'Type of events that should be sent to the webhook URL. (default: all)',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A webhook specification object.' })
              .exactOptional(),
            maxConcurrency: z
              .int()
              .meta({
                description:
                  "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              })
              .exactOptional(),
            ignoreInvalidURLs: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
              })
              .exactOptional(),
          }),
          ScrapeOptionsSchema,
        ),
        z.object({
          zeroDataRetention: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
            })
            .exactOptional(),
        }),
      ),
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  status: z
                    .literal('cancelled')
                    .meta({ examples: ['cancelled'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Batch scrape job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Batch scrape job not found.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
