import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  EnterpriseConnectionSchema,
  EnterpriseConnectionTestRunSchema,
  EnterpriseConnectionTestRunResponseSchema,
  EnterpriseConnectionTestRunsSchema,
  EnterpriseConnectionsSchema,
} from '../../components/schemas'
import { EnterpriseConnectionsModel } from './model'

export const enterpriseConnections = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    EnterpriseConnection: EnterpriseConnectionSchema,
    EnterpriseConnectionTestRun: EnterpriseConnectionTestRunSchema,
    EnterpriseConnectionTestRunResponse: EnterpriseConnectionTestRunResponseSchema,
    EnterpriseConnectionTestRuns: EnterpriseConnectionTestRunsSchema,
    EnterpriseConnections: EnterpriseConnectionsSchema,
  })
  .get('/enterprise_connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnterpriseConnectionsModel.ListEnterpriseConnectionsQuery,
    response: {
      200: 'EnterpriseConnections',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'List enterprise connections',
      description:
        'Returns the list of enterprise connections for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.',
      operationId: 'ListEnterpriseConnections',
    },
  })
  .post('/enterprise_connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: EnterpriseConnectionsModel.CreateEnterpriseConnectionBody,
    response: {
      201: 'EnterpriseConnection',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'Create an enterprise connection',
      description: 'Create a new enterprise connection.',
      operationId: 'CreateEnterpriseConnection',
    },
  })
  .get('/enterprise_connections/:enterprise_connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterpriseConnectionsModel.GetEnterpriseConnectionParams,
    response: {
      200: 'EnterpriseConnection',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'Retrieve an enterprise connection',
      description:
        'Fetches the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
      operationId: 'GetEnterpriseConnection',
    },
  })
  .delete('/enterprise_connections/:enterprise_connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterpriseConnectionsModel.DeleteEnterpriseConnectionParams,
    response: { 200: 'DeletedObject', 402: 'ClerkErrors', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'Delete an enterprise connection',
      description:
        'Deletes the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
      operationId: 'DeleteEnterpriseConnection',
    },
  })
  .patch('/enterprise_connections/:enterprise_connection_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnterpriseConnectionsModel.UpdateEnterpriseConnectionParams,
    body: EnterpriseConnectionsModel.UpdateEnterpriseConnectionBody,
    response: {
      200: 'EnterpriseConnection',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'Update an enterprise connection',
      description:
        "Updates the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.\nWhen enabling the connection (setting `active` to true), any existing verified organization domains that match the connection's domains (e.g. used for enrollment modes like automatic invitation) may be deleted so the connection can be enabled.",
      operationId: 'UpdateEnterpriseConnection',
    },
  })
  .get('/enterprise_connections/:enterprise_connection_id/test_runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnterpriseConnectionsModel.ListEnterpriseConnectionTestRunsParams,
    query: EnterpriseConnectionsModel.ListEnterpriseConnectionTestRunsQuery,
    response: {
      200: 'EnterpriseConnectionTestRuns',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'List enterprise connection test runs',
      description:
        'Returns a paginated list of SAML or OIDC debug test runs for an enterprise connection.',
      operationId: 'ListEnterpriseConnectionTestRuns',
    },
  })
  .post('/enterprise_connections/:enterprise_connection_id/test_runs', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnterpriseConnectionsModel.CreateEnterpriseConnectionTestRunParams,
    response: {
      200: 'EnterpriseConnectionTestRunResponse',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Enterprise Connections'],
      summary: 'Create an enterprise connection test run',
      description: 'Returns a short-lived URL that starts the IdP test flow for this connection.',
      operationId: 'CreateEnterpriseConnectionTestRun',
    },
  })
