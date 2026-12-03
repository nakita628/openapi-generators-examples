import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorResponseSchema,
  ExecuteRequestSchema,
  ExecuteResponseSchema,
  ExposedActionResponseSchemaSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/check/',
    describeRoute({
      description: 'Test that the API and auth are working.',
      operationId: 'check',
      responses: { '200': { description: 'OK' } },
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
      summary: 'Check',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/configuration-link/',
    describeRoute({
      description:
        'If the user wants to execute actions that are not exposed, they can\ngo here to configure and expose more.',
      operationId: 'get_configuration_link',
      responses: { '200': { description: 'OK' } },
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
      summary: 'Get Configuration Link',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/exposed/',
    describeRoute({
      description: 'List all the currently exposed actions for the given account.',
      operationId: 'list_exposed_actions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExposedActionResponseSchemaSchema) } },
          description: 'OK',
        },
      },
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
      summary: 'List Exposed Actions',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/exposed/:exposed_app_action_id/execute/',
    describeRoute({
      description:
        'Give us a plain english description of exact action you want to do.\nThere should be dynamically generated documentation for this endpoint\nfor each action that is exposed.',
      operationId: 'execute_app_action_endpoint',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExecuteResponseSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad Request',
        },
      },
      security: [
        { SessionAuth: [] },
        { AccessPointApiKeyHeader: [] },
        { AccessPointApiKeyQuery: [] },
        { AccessPointOAuth: [] },
      ],
      summary: 'Execute App Action Endpoint',
    }),
    validator(
      'param',
      v.object({ exposed_app_action_id: v.pipe(v.string(), v.regex(/^[A-Z0-9]{26}$/)) }),
    ),
    validator('json', ExecuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
