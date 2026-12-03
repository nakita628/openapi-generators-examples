import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  InstanceNotFoundSchema,
  GetInstancesHealthStatusResponseSchema,
  GetInstancesHealthStatusRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatusHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
  describeRoute({
    operationId: 'GetInstancesHealthStatus',
    description:
      "<p>Gets the current health status (<code>Healthy</code>, <code>Unhealthy</code>, or <code>Unknown</code>) of one or more instances that are associated with a specified service.</p> <note> <p>There's a brief delay between when you register an instance and when the health status for the instance is available. </p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetInstancesHealthStatusResponseSchema) },
        },
      },
      '480': {
        description: 'InstanceNotFound',
        content: { 'application/json': { schema: resolver(InstanceNotFoundSchema) } },
      },
      '481': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '482': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.GetInstancesHealthStatus'),
    }),
  ),
  validator('json', GetInstancesHealthStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
