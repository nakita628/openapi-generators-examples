import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WebhookDeliverySchema, ListWebhookDeliveriesResponseResponse } from '../components'

export const webhookDeliveriesHandler = new Hono()
  .get(
    '/webhook_deliveries',
    describeRoute({
      description: 'Lists webhook_deliveries for the authenticated user',
      operationId: 'getWebhookDeliveries',
      responses: {
        '200': ListWebhookDeliveriesResponseResponse,
        '401': { description: 'Unauthorized' },
        '422': { description: 'Unprocessable entity' },
      },
      summary: 'List webhook deliveries',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      v.object({
        'filter[status][eq]': v.optional(
          v.pipe(v.picklist(['delivered', 'failed']), v.metadata({ examples: ['delivered'] })),
        ),
        'filter[webhook][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['call.initiated'] })),
        ),
        'filter[attempts][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://fallback.example.com/webhooks'] })),
        ),
        'filter[started_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[started_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[finished_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[finished_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_deliveries/:id',
    describeRoute({
      description:
        'Provides webhook_delivery debug data, such as timestamps, delivery status and attempts.',
      operationId: 'getWebhookDelivery',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: WebhookDeliverySchema }))),
            },
          },
          description: 'Webhook delivery record.',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'WebhookDelivery not found' },
      },
      summary: 'Find webhook_delivery details by ID',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
