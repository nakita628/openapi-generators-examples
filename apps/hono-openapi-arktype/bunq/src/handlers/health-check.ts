import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HealthCheckListingSchema, GenericErrorResponse } from '../components'

export const healthCheckHandler = new Hono().get(
  '/health-check',
  describeRoute({
    tags: ['health-check'],
    summary: '',
    operationId: 'List_all_HealthCheck',
    description: 'Basic health check for uptime and instance health monitoring.',
    responses: {
      '200': {
        description: 'Basic health check for uptime and instance health monitoring.',
        content: {
          'application/json': { schema: resolver(type(HealthCheckListingSchema).array()) },
        },
        headers: {
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
  }),
  validator(
    'header',
    type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
