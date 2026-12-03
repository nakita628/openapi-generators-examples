import { Hono } from 'hono'
import {
  getWorkflowsIntegrationsHandler,
  getWorkflowsIntegrationsIdHandler,
  getWorkflowsIntegrationsConnectionsHandler,
  getWorkflowsIntegrationsIntegrationIdConnectionsHandler,
  postWorkflowsIntegrationsIntegrationIdConnectionsHandler,
  getWorkflowsIntegrationsIntegrationIdConnectionsIdHandler,
  deleteWorkflowsIntegrationsIntegrationIdConnectionsIdHandler,
  patchWorkflowsIntegrationsIntegrationIdConnectionsIdHandler,
} from '../routes'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
    getWorkflowsIntegrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/integrations/:id',
    getWorkflowsIntegrationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/integrations/connections',
    getWorkflowsIntegrationsConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workflows/integrations/:integration_id/connections',
    getWorkflowsIntegrationsIntegrationIdConnectionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/workflows/integrations/:integration_id/connections',
    postWorkflowsIntegrationsIntegrationIdConnectionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    getWorkflowsIntegrationsIntegrationIdConnectionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    deleteWorkflowsIntegrationsIntegrationIdConnectionsIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    patchWorkflowsIntegrationsIntegrationIdConnectionsIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
