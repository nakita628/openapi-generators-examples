import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  GetServiceResponseSchema,
  GetServiceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetServiceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
  describeRoute({
    operationId: 'GetService',
    description: 'Gets the settings for a specified service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetServiceResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.GetService'),
    }),
  ),
  validator('json', GetServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
