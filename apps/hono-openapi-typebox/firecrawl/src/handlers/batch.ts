import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ScrapeOptionsSchema,
  CrawlErrorsResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  BatchScrapeResponseObjSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchScrapeResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            urls: Type.Array(Type.String({ format: 'uri', description: 'The URL to scrape' })),
            webhook: Type.Optional(
              Type.Object(
                {
                  url: Type.String({
                    description:
                      'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                  }),
                  headers: Type.Optional(
                    Type.Record(Type.String(), Type.String(), {
                      description: 'Headers to send to the webhook URL.',
                    }),
                  ),
                  metadata: Type.Optional(
                    Type.Any({
                      description:
                        'Custom metadata that will be included in all webhook payloads for this crawl',
                    }),
                  ),
                  events: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Literal('completed'),
                        Type.Literal('page'),
                        Type.Literal('failed'),
                        Type.Literal('started'),
                      ]),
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
            maxConcurrency: Type.Optional(
              Type.Integer({
                description:
                  "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              }),
            ),
            ignoreInvalidURLs: Type.Optional(
              Type.Boolean({
                description:
                  'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
                default: true,
              }),
            ),
          }),
          ScrapeOptionsSchema,
          Type.Object({
            zeroDataRetention: Type.Optional(
              Type.Boolean({
                description:
                  'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
                default: false,
              }),
            ),
          }),
        ]),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchScrapeStatusResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Literal('cancelled', { examples: ['cancelled'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Batch scrape job not found.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CrawlErrorsResponseObjSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
