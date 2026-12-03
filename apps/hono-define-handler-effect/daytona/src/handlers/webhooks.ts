import { Hono } from 'hono'
import {
  postWebhooksOrganizationsOrganizationIdAppPortalAccessHandler,
  getWebhooksOrganizationsOrganizationIdInitializationStatusHandler,
  postWebhooksOrganizationsOrganizationIdInitializeHandler,
  postWebhooksOrganizationsOrganizationIdRefreshEndpointsHandler,
} from '../routes'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/organizations/:organizationId/app-portal-access',
    postWebhooksOrganizationsOrganizationIdAppPortalAccessHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/webhooks/organizations/:organizationId/initialization-status',
    getWebhooksOrganizationsOrganizationIdInitializationStatusHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/webhooks/organizations/:organizationId/initialize',
    postWebhooksOrganizationsOrganizationIdInitializeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webhooks/organizations/:organizationId/refresh-endpoints',
    postWebhooksOrganizationsOrganizationIdRefreshEndpointsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
