import { Elysia, t } from 'elysia'
import {
  CursorPaginationSchema,
  WorkflowIntegrationSchema,
  WorkflowIntegrationConnectionSchema,
} from '../../components/schemas'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .model({
    CursorPagination: CursorPaginationSchema,
    WorkflowIntegration: WorkflowIntegrationSchema,
    WorkflowIntegrationConnection: WorkflowIntegrationConnectionSchema,
  })
  .get('/workflows/integrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.listWorkflowIntegrationsQuery,
    headers: WorkflowsModel.listWorkflowIntegrationsHeaders,
    response: {
      200: WorkflowsModel.listWorkflowIntegrationsResponse200,
      400: WorkflowsModel.listWorkflowIntegrationsResponse400,
      401: WorkflowsModel.listWorkflowIntegrationsResponse401,
      403: WorkflowsModel.listWorkflowIntegrationsResponse403,
      404: WorkflowsModel.listWorkflowIntegrationsResponse404,
      429: WorkflowsModel.listWorkflowIntegrationsResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'List Workflow Integrations',
      description:
        'List available Workflow Integrations.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
      operationId: 'listWorkflowIntegrations',
    },
  })
  .get('/workflows/integrations/:integration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowIntegrationParams,
    headers: WorkflowsModel.getWorkflowIntegrationHeaders,
    response: {
      200: 'WorkflowIntegration',
      400: WorkflowsModel.getWorkflowIntegrationResponse400,
      401: WorkflowsModel.getWorkflowIntegrationResponse401,
      403: WorkflowsModel.getWorkflowIntegrationResponse403,
      404: WorkflowsModel.getWorkflowIntegrationResponse404,
      429: WorkflowsModel.getWorkflowIntegrationResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'Get Workflow Integration',
      description:
        'Get details about a Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
      operationId: 'getWorkflowIntegration',
    },
  })
  .get('/workflows/integrations/connections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.listWorkflowIntegrationConnectionsQuery,
    headers: WorkflowsModel.listWorkflowIntegrationConnectionsHeaders,
    response: {
      200: WorkflowsModel.listWorkflowIntegrationConnectionsResponse200,
      400: WorkflowsModel.listWorkflowIntegrationConnectionsResponse400,
      401: WorkflowsModel.listWorkflowIntegrationConnectionsResponse401,
      403: WorkflowsModel.listWorkflowIntegrationConnectionsResponse403,
      404: WorkflowsModel.listWorkflowIntegrationConnectionsResponse404,
      429: WorkflowsModel.listWorkflowIntegrationConnectionsResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'List all Workflow Integration Connections',
      description:
        'List all Workflow Integration Connections.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      operationId: 'listWorkflowIntegrationConnections',
    },
  })
  .get('/workflows/integrations/:integration_id/connections', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationParams,
    query: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationQuery,
    headers: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationHeaders,
    response: {
      200: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationResponse200,
      400: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationResponse400,
      401: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationResponse401,
      403: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationResponse403,
      404: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationResponse404,
      429: WorkflowsModel.listWorkflowIntegrationConnectionsByIntegrationResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'List Workflow Integration Connections',
      description:
        'List all Workflow Integration Connections for a specific Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      operationId: 'listWorkflowIntegrationConnectionsByIntegration',
    },
  })
  .post('/workflows/integrations/:integration_id/connections', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.createWorkflowIntegrationConnectionParams,
    headers: WorkflowsModel.createWorkflowIntegrationConnectionHeaders,
    body: WorkflowsModel.createWorkflowIntegrationConnectionBody,
    response: {
      201: 'WorkflowIntegrationConnection',
      400: WorkflowsModel.createWorkflowIntegrationConnectionResponse400,
      401: WorkflowsModel.createWorkflowIntegrationConnectionResponse401,
      403: WorkflowsModel.createWorkflowIntegrationConnectionResponse403,
      404: WorkflowsModel.createWorkflowIntegrationConnectionResponse404,
      429: WorkflowsModel.createWorkflowIntegrationConnectionResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'Create Workflow Integration Connection',
      description:
        'Create a new Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      operationId: 'createWorkflowIntegrationConnection',
    },
  })
  .get('/workflows/integrations/:integration_id/connections/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowIntegrationConnectionParams,
    headers: WorkflowsModel.getWorkflowIntegrationConnectionHeaders,
    response: {
      200: 'WorkflowIntegrationConnection',
      400: WorkflowsModel.getWorkflowIntegrationConnectionResponse400,
      401: WorkflowsModel.getWorkflowIntegrationConnectionResponse401,
      403: WorkflowsModel.getWorkflowIntegrationConnectionResponse403,
      404: WorkflowsModel.getWorkflowIntegrationConnectionResponse404,
      429: WorkflowsModel.getWorkflowIntegrationConnectionResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'Get Workflow Integration Connection',
      description:
        'Get details about a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
      operationId: 'getWorkflowIntegrationConnection',
    },
  })
  .delete('/workflows/integrations/:integration_id/connections/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.deleteWorkflowIntegrationConnectionParams,
    headers: WorkflowsModel.deleteWorkflowIntegrationConnectionHeaders,
    response: {
      204: t.Void(),
      400: WorkflowsModel.deleteWorkflowIntegrationConnectionResponse400,
      401: WorkflowsModel.deleteWorkflowIntegrationConnectionResponse401,
      403: WorkflowsModel.deleteWorkflowIntegrationConnectionResponse403,
      404: WorkflowsModel.deleteWorkflowIntegrationConnectionResponse404,
      429: WorkflowsModel.deleteWorkflowIntegrationConnectionResponse429,
    },
    detail: {
      tags: ['Workflow Integrations'],
      summary: 'Delete Workflow Integration Connection',
      description:
        'Delete a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
      operationId: 'deleteWorkflowIntegrationConnection',
    },
  })
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: WorkflowsModel.updateWorkflowIntegrationConnectionParams,
      headers: WorkflowsModel.updateWorkflowIntegrationConnectionHeaders,
      body: WorkflowsModel.updateWorkflowIntegrationConnectionBody,
      response: {
        200: 'WorkflowIntegrationConnection',
        400: WorkflowsModel.updateWorkflowIntegrationConnectionResponse400,
        401: WorkflowsModel.updateWorkflowIntegrationConnectionResponse401,
        403: WorkflowsModel.updateWorkflowIntegrationConnectionResponse403,
        404: WorkflowsModel.updateWorkflowIntegrationConnectionResponse404,
        429: WorkflowsModel.updateWorkflowIntegrationConnectionResponse429,
      },
      detail: {
        tags: ['Workflow Integrations'],
        summary: 'Update Workflow Integration Connection',
        description:
          'Update an existing Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
        operationId: 'updateWorkflowIntegrationConnection',
      },
    },
  )
