import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[status][eq]?': "'delivered' | 'failed'",
        'filter[webhook][contains]?': 'string',
        'filter[attempts][contains]?': 'string',
        'filter[started_at][gte]?': 'string',
        'filter[started_at][lte]?': 'string',
        'filter[finished_at][gte]?': 'string',
        'filter[finished_at][lte]?': 'string',
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
            'application/json': { schema: resolver(type({ 'data?': WebhookDeliverySchema })) },
          },
          description: 'Webhook delivery record.',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'WebhookDelivery not found' },
      },
      summary: 'Find webhook_delivery details by ID',
      tags: ['Webhooks'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
