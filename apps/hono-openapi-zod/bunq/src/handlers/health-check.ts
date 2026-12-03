import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(HealthCheckListingSchema)) } },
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
    z.object({
      'cache-control': z.string().exactOptional(),
      'user-agent': z.string(),
      'x-bunq-language': z.string().exactOptional(),
      'x-bunq-region': z.string().exactOptional(),
      'x-bunq-client-request-id': z.string().exactOptional(),
      'x-bunq-geolocation': z.string().exactOptional(),
      'x-bunq-client-authentication': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
