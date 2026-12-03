import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
      },
    }),
    validator(
      'json',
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
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type({ 'status?': "'cancelled'" })) } },
        },
        '404': {
          description: 'Batch scrape job not found',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
