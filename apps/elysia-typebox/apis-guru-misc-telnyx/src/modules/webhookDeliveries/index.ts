import { Elysia, t } from 'elysia'
import {
  Error2Schema,
  PaginationMetaSimpleSchema,
  AttemptSchema,
  HttpSchema,
  HttpHeadersSchema,
  WebhookDeliverySchema,
} from '../../components/schemas'
import { WebhookDeliveriesModel } from './model'

export const webhookDeliveries = new Elysia()
  .model({
    Error2: Error2Schema,
    PaginationMetaSimple: PaginationMetaSimpleSchema,
    Attempt: AttemptSchema,
    Http: HttpSchema,
    HttpHeaders: HttpHeadersSchema,
    WebhookDelivery: WebhookDeliverySchema,
  })
  .get('/webhook_deliveries', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhookDeliveriesModel.getWebhookDeliveriesQuery,
    response: {
      200: WebhookDeliveriesModel.getWebhookDeliveriesResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhook deliveries',
      description: 'Lists webhook_deliveries for the authenticated user',
      operationId: 'getWebhookDeliveries',
    },
  })
  .get('/webhook_deliveries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhookDeliveriesModel.getWebhookDeliveryParams,
    response: {
      200: WebhookDeliveriesModel.getWebhookDeliveryResponse200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Find webhook_delivery details by ID',
      description:
        'Provides webhook_delivery debug data, such as timestamps, delivery status and attempts.',
      operationId: 'getWebhookDelivery',
    },
  })
