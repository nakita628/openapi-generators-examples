import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.DeregisterInstance'),
    }),
  ),
  validator('json', DeregisterInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
