import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  ExecuteRequestSchema,
  ExecuteResponseSchema,
  ExposedActionResponseSchemaSchema,
  ExposedActionSchemaSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ExecuteRequest: ExecuteRequestSchema,
    ExecuteResponse: ExecuteResponseSchema,
    ExposedActionResponseSchema: ExposedActionResponseSchemaSchema,
    ExposedActionSchema: ExposedActionSchemaSchema,
  })
  .get('/api/v1/check', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Check',
      description: 'Test that the API and auth are working.',
      operationId: 'check',
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
    },
  })
  .get('/api/v1/configuration-link', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Configuration Link',
      description:
        'If the user wants to execute actions that are not exposed, they can\ngo here to configure and expose more.',
      operationId: 'get_configuration_link',
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
    },
  })
  .get('/api/v1/exposed', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ExposedActionResponseSchema' },
    detail: {
      tags: [],
      summary: 'List Exposed Actions',
      description: 'List all the currently exposed actions for the given account.',
      operationId: 'list_exposed_actions',
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
    },
  })
  .post('/api/v1/exposed/:exposed_app_action_id/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.execute_app_action_endpointParams,
    body: 'ExecuteRequest',
    response: { 200: 'ExecuteResponse', 400: 'ErrorResponse' },
    detail: {
      tags: [],
      summary: 'Execute App Action Endpoint',
      description:
        'Give us a plain english description of exact action you want to do.\nThere should be dynamically generated documentation for this endpoint\nfor each action that is exposed.',
      operationId: 'execute_app_action_endpoint',
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
    },
  })
