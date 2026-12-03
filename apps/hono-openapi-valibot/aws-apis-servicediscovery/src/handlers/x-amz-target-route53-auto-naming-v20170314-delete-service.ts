import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  ResourceInUseSchema,
  DeleteServiceResponseSchema,
  DeleteServiceRequestSchema,
  ServiceNotFoundSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DeleteServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
  describeRoute({
    operationId: 'DeleteService',
    description:
      'Deletes a specified service. If the service still contains one or more registered instances, the request fails.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteServiceResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
      },
      '482': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.DeleteService'),
    }),
  ),
  validator('json', DeleteServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
