import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(HealthCheckListingSchema)) } },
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
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
