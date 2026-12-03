import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  InstanceNotFoundSchema,
  UpdateInstanceCustomHealthStatusRequestSchema,
  CustomHealthNotFoundSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    describeRoute({
      operationId: 'UpdateInstanceCustomHealthStatus',
      description:
        '<p>Submits a request to change the health status of a custom health check to healthy or unhealthy.</p> <p>You can use <code>UpdateInstanceCustomHealthStatus</code> to change the status only for custom health checks, which you define using <code>HealthCheckCustomConfig</code> when you create a service. You can\'t use it to change the status for Route 53 health checks, which you define using <code>HealthCheckConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_HealthCheckCustomConfig.html">HealthCheckCustomConfig</a>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InstanceNotFound',
          content: { 'application/json': { schema: resolver(InstanceNotFoundSchema) } },
        },
        '481': {
          description: 'ServiceNotFound',
          content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
        },
        '482': {
          description: 'CustomHealthNotFound',
          content: { 'application/json': { schema: resolver(CustomHealthNotFoundSchema) } },
        },
        '483': {
          description: 'InvalidInput',
          content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus'),
      }),
    ),
    validator('json', UpdateInstanceCustomHealthStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
