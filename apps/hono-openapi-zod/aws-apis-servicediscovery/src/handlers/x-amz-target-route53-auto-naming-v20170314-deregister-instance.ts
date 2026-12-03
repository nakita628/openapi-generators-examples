import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  ResourceInUseSchema,
  ServiceNotFoundSchema,
  DeregisterInstanceResponseSchema,
  DeregisterInstanceRequestSchema,
  InstanceNotFoundSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
  describeRoute({
    operationId: 'DeregisterInstance',
    description:
      'Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeregisterInstanceResponseSchema) } },
      },
      '480': {
        description: 'DuplicateRequest',
        content: { 'application/json': { schema: resolver(DuplicateRequestSchema) } },
      },
      '481': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '482': {
        description: 'InstanceNotFound',
        content: { 'application/json': { schema: resolver(InstanceNotFoundSchema) } },
      },
      '483': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '484': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.DeregisterInstance'),
    }),
  ),
  validator('json', DeregisterInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
