import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorResponseSchema, GetAllIntegrationsResponseSchema } from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    describeRoute({
      operationId: 'getAllIntegrations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAllIntegrationsResponseSchema) } },
          description: 'Successful operation',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all integrations for the user',
      tags: ['integrations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration',
    describeRoute({
      operationId: 'deleteIntegration',
      responses: {
        '204': { description: 'Successful delete operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Key not found',
        },
      },
      summary: 'Delete an integration',
      tags: ['integrations'],
    }),
    validator('param', v.object({ integration: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
