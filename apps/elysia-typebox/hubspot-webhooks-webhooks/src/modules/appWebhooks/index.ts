import { Elysia, t } from 'elysia'
import {
  BatchInputSubscriptionBatchUpdateRequestSchema,
  BatchResponseSubscriptionResponseSchema,
  BatchResponseSubscriptionResponseWithErrorsSchema,
  ErrorDetailSchema,
  SettingsChangeRequestSchema,
  SettingsResponseSchema,
  StandardErrorSchema,
  SubscriptionBatchUpdateRequestSchema,
  SubscriptionCreateRequestSchema,
  SubscriptionListResponseSchema,
  SubscriptionPatchRequestSchema,
  SubscriptionResponseSchema,
  ThrottlingSettingsSchema,
} from '../../components/schemas'
import { AppWebhooksModel } from './model'

export const appWebhooks = new Elysia()
  .model({
    BatchInputSubscriptionBatchUpdateRequest: BatchInputSubscriptionBatchUpdateRequestSchema,
    BatchResponseSubscriptionResponse: BatchResponseSubscriptionResponseSchema,
    BatchResponseSubscriptionResponseWithErrors: BatchResponseSubscriptionResponseWithErrorsSchema,
    ErrorDetail: ErrorDetailSchema,
    SettingsChangeRequest: SettingsChangeRequestSchema,
    SettingsResponse: SettingsResponseSchema,
    StandardError: StandardErrorSchema,
    SubscriptionBatchUpdateRequest: SubscriptionBatchUpdateRequestSchema,
    SubscriptionCreateRequest: SubscriptionCreateRequestSchema,
    SubscriptionListResponse: SubscriptionListResponseSchema,
    SubscriptionPatchRequest: SubscriptionPatchRequestSchema,
    SubscriptionResponse: SubscriptionResponseSchema,
    ThrottlingSettings: ThrottlingSettingsSchema,
  })
  .get('/app-webhooks/2026-09/:appId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.getAppWebhooks202609AppIdSettingsGetAllParams,
    response: { 200: 'SettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Read webhook settings',
      description:
        'Retrieve the webhook settings for the specified app, including the webhook’s target URL, throttle configuration, and create/update date.',
      operationId: 'get-/app-webhooks/2026-09/{appId}/settings_getAll',
      security: [{ developer_hapikey: [] }],
    },
  })
  .put('/app-webhooks/2026-09/:appId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.putAppWebhooks202609AppIdSettingsConfigureParams,
    body: 'SettingsChangeRequest',
    response: { 200: 'SettingsResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update webhook settings',
      description: 'Update webhook settings for the specified app.',
      operationId: 'put-/app-webhooks/2026-09/{appId}/settings_configure',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/app-webhooks/2026-09/:appId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.deleteAppWebhooks202609AppIdSettingsClearParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete webhook settings',
      description:
        'Delete the webhook settings for the specified app. Event subscriptions will not be deleted, but will be paused until another webhook is created.',
      operationId: 'delete-/app-webhooks/2026-09/{appId}/settings_clear',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/app-webhooks/2026-09/:appId/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.getAppWebhooks202609AppIdSubscriptionsGetAllParams,
    response: { 200: 'SubscriptionListResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Read event subscriptions',
      description: 'Retrieve event subscriptions for the specified app.',
      operationId: 'get-/app-webhooks/2026-09/{appId}/subscriptions_getAll',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/app-webhooks/2026-09/:appId/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.postAppWebhooks202609AppIdSubscriptionsCreateParams,
    body: 'SubscriptionCreateRequest',
    response: { 201: 'SubscriptionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create an event subscription',
      description: 'Create new event subscription for the specified app.',
      operationId: 'post-/app-webhooks/2026-09/{appId}/subscriptions_create',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/app-webhooks/2026-09/:appId/subscriptions/batch/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.postAppWebhooks202609AppIdSubscriptionsBatchUpdateUpdateBatchParams,
    body: 'BatchInputSubscriptionBatchUpdateRequest',
    response: {
      200: 'BatchResponseSubscriptionResponse',
      207: 'BatchResponseSubscriptionResponseWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch create event subscriptions',
      description: 'Batch create event subscriptions for the specified app.',
      operationId: 'post-/app-webhooks/2026-09/{appId}/subscriptions/batch/update_updateBatch',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/app-webhooks/2026-09/:appId/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.getAppWebhooks202609AppIdSubscriptionsSubscriptionIdGetByIdParams,
    response: { 200: 'SubscriptionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Read an event subscription',
      description: 'Retrieve a specific event subscription by ID.',
      operationId: 'get-/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}_getById',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/app-webhooks/2026-09/:appId/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.deleteAppWebhooks202609AppIdSubscriptionsSubscriptionIdArchiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete event subscription',
      description: 'Delete an existing event subscription by ID.',
      operationId: 'delete-/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}_archive',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch('/app-webhooks/2026-09/:appId/subscriptions/:subscriptionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppWebhooksModel.patchAppWebhooks202609AppIdSubscriptionsSubscriptionIdUpdateParams,
    body: 'SubscriptionPatchRequest',
    response: { 200: 'SubscriptionResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update an event subscription',
      description: 'Update an existing event subscription by ID.',
      operationId: 'patch-/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}_update',
      security: [{ developer_hapikey: [] }],
    },
  })
