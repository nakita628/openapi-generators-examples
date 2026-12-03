import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  SandboxEventSchema,
  WebhookConfigurationSchema,
  WebhookCreateSchema,
  WebhookCreationSchema,
  WebhookDeliveriesListPayloadSchema,
  WebhookDeliverySchema,
  WebhookDeliveryDurationStatsSchema,
  WebhookDeliveryGroupSchema,
  WebhookDeliveryStatsSchema,
  WebhookDeliveryStatsBucketSchema,
  WebhookDetailSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    Error: ErrorSchema,
    SandboxEvent: SandboxEventSchema,
    WebhookConfiguration: WebhookConfigurationSchema,
    WebhookCreate: WebhookCreateSchema,
    WebhookCreation: WebhookCreationSchema,
    WebhookDeliveriesListPayload: WebhookDeliveriesListPayloadSchema,
    WebhookDelivery: WebhookDeliverySchema,
    WebhookDeliveryDurationStats: WebhookDeliveryDurationStatsSchema,
    WebhookDeliveryGroup: WebhookDeliveryGroupSchema,
    WebhookDeliveryStats: WebhookDeliveryStatsSchema,
    WebhookDeliveryStatsBucket: WebhookDeliveryStatsBucketSchema,
    WebhookDetail: WebhookDetailSchema,
  })
  .get('/events/sandboxes/:sandboxID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsSandboxesBySandboxIDParams,
    query: EventsModel.getEventsSandboxesBySandboxIDQuery,
    response: {
      200: EventsModel.getEventsSandboxesBySandboxIDResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['events'],
      description: 'Get sandbox events',
      operationId: 'getEventsSandboxesBySandboxID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/events/sandboxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsSandboxesQuery,
    response: {
      200: EventsModel.getEventsSandboxesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['events'],
      description: 'Get all sandbox events for the team associated with the API key',
      operationId: 'getEventsSandboxes',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/events/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: EventsModel.getEventsWebhooksResponse200,
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      description: 'List registered webhooks.',
      operationId: 'getEventsWebhooks',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .post('/events/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookCreate',
    response: {
      201: 'WebhookCreation',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      description: 'Register events webhook.',
      operationId: 'postEventsWebhooks',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/events/webhooks/:webhookID', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsWebhooksByWebhookIDParams,
    response: { 200: 'WebhookDetail', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['webhooks'],
      description: 'Get a registered webhook.',
      operationId: 'getEventsWebhooksByWebhookID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .delete('/events/webhooks/:webhookID', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.deleteEventsWebhooksByWebhookIDParams,
    response: {
      200: t.Void(),
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      description: 'Delete a registered webhook.',
      operationId: 'deleteEventsWebhooksByWebhookID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .patch('/events/webhooks/:webhookID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.patchEventsWebhooksByWebhookIDParams,
    body: 'WebhookConfiguration',
    response: {
      200: 'WebhookDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      description: 'Update a registered webhook configuration.',
      operationId: 'patchEventsWebhooksByWebhookID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/events/webhooks/:webhookID/deliveries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsWebhooksByWebhookIDDeliveriesParams,
    query: EventsModel.getEventsWebhooksByWebhookIDDeliveriesQuery,
    response: {
      200: 'WebhookDeliveriesListPayload',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['webhooks'],
      description: 'List webhook delivery attempts.',
      operationId: 'getEventsWebhooksByWebhookIDDeliveries',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/events/webhooks/:webhookID/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsWebhooksByWebhookIDStatsParams,
    query: EventsModel.getEventsWebhooksByWebhookIDStatsQuery,
    response: { 200: 'WebhookDeliveryStats', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['webhooks'],
      description: 'Get webhook delivery aggregate stats.',
      operationId: 'getEventsWebhooksByWebhookIDStats',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
