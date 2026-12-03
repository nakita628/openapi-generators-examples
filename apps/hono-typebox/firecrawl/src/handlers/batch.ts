import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ScrapeOptionsSchema } from '../components'

export const batchHandler = new Hono()
  .post(
    '/batch/scrape',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batch/scrape/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/batch/scrape/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batch/scrape/:id/errors',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
