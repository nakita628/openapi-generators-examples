import { Elysia, t } from 'elysia'
import {
  WebhookAppPortalAccessSchema,
  WebhookInitializationStatusSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    WebhookAppPortalAccess: WebhookAppPortalAccessSchema,
    WebhookInitializationStatus: WebhookInitializationStatusSchema,
  })
  .post('/webhooks/organizations/:organizationId/app-portal-access', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.WebhookController_getAppPortalAccessParams,
    headers: WebhooksModel.WebhookController_getAppPortalAccessHeaders,
    response: { 200: 'WebhookAppPortalAccess' },
    detail: {
      tags: ['webhooks'],
      summary: 'Get Svix Consumer App Portal access for an organization',
      operationId: 'WebhookController_getAppPortalAccess',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get(
    '/webhooks/organizations/:organizationId/initialization-status',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: WebhooksModel.WebhookController_getInitializationStatusParams,
      headers: WebhooksModel.WebhookController_getInitializationStatusHeaders,
      response: { 200: 'WebhookInitializationStatus', 404: t.Void() },
      detail: {
        tags: ['webhooks'],
        summary: 'Get webhook initialization status for an organization',
        operationId: 'WebhookController_getInitializationStatus',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .post('/webhooks/organizations/:organizationId/initialize', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.WebhookController_initializeWebhooksParams,
    headers: WebhooksModel.WebhookController_initializeWebhooksHeaders,
    response: { 201: 'WebhookInitializationStatus' },
    detail: {
      tags: ['webhooks'],
      summary: 'Initialize webhooks for an organization',
      operationId: 'WebhookController_initializeWebhooks',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/webhooks/organizations/:organizationId/refresh-endpoints', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.WebhookController_refreshEndpointsParams,
    headers: WebhooksModel.WebhookController_refreshEndpointsHeaders,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Refresh cached endpoint presence flag for an organization',
      operationId: 'WebhookController_refreshEndpoints',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
