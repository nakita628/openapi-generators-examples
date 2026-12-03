import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetService'),
    }),
  ),
  validator('json', GetServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
