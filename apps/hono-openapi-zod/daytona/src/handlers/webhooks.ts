import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/organizations/:organizationId/app-portal-access',
    describeRoute({
      operationId: 'WebhookController_getAppPortalAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookAppPortalAccessSchema) } },
          description: 'App Portal access generated successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get Svix Consumer App Portal access for an organization',
      tags: ['webhooks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/organizations/:organizationId/initialization-status',
    describeRoute({
      operationId: 'WebhookController_getInitializationStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookInitializationStatusSchema) } },
          description: 'Webhook initialization status',
        },
        '404': { description: 'Webhook initialization status not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get webhook initialization status for an organization',
      tags: ['webhooks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/initialize',
    describeRoute({
      operationId: 'WebhookController_initializeWebhooks',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WebhookInitializationStatusSchema) } },
          description: 'Webhooks initialized successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Initialize webhooks for an organization',
      tags: ['webhooks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/refresh-endpoints',
    describeRoute({
      operationId: 'WebhookController_refreshEndpoints',
      responses: {
        '204': { description: 'Endpoint flag refreshed' },
        '404': { description: 'Webhook initialization status not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Refresh cached endpoint presence flag for an organization',
      tags: ['webhooks'],
    }),
    validator('param', z.object({ organizationId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
