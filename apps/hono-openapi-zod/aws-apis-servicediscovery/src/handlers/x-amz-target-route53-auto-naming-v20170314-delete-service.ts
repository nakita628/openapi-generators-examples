import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.DeleteService'),
    }),
  ),
  validator('json', DeleteServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
