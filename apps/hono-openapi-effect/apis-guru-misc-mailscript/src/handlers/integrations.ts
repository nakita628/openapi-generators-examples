import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, GetAllIntegrationsResponseSchema } from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    describeRoute({
      operationId: 'getAllIntegrations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAllIntegrationsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Key not found',
        },
      },
      summary: 'Delete an integration',
      tags: ['integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
