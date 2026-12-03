import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[status][eq]': z
          .enum(['delivered', 'failed'])
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        'filter[webhook][contains]': z
          .string()
          .meta({ examples: ['call.initiated'] })
          .exactOptional(),
        'filter[attempts][contains]': z
          .string()
          .meta({ examples: ['https://fallback.example.com/webhooks'] })
          .exactOptional(),
        'filter[started_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[started_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[finished_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[finished_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
              schema: resolver(z.object({ data: WebhookDeliverySchema.exactOptional() })),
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
      z.object({ id: z.uuid().meta({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
