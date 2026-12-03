import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { FDXNotificationSchema, PlaidErrorSchema } from '../components'

export const fdxHandler = new Hono().post(
  '/fdx/notifications',
  describeRoute({
    description: 'A generic webhook receiver endpoint for FDX Event Notifications',
    externalDocs: { url: '/api/fdx/notifications/#post' },
    operationId: 'fdxNotifications',
    responses: {
      '200': { description: 'OK' },
      default: {
        content: { 'application/json': { schema: resolver(PlaidErrorSchema) } },
        description: 'Error response.',
      },
    },
    summary: 'Webhook receiver for fdx notifications',
    tags: ['plaid'],
  }),
  validator('json', FDXNotificationSchema),
  (c) => { throw new Error('Not implemented') },
)
