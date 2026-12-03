import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  InstanceNotFoundSchema,
  GetInstanceResponseSchema,
  GetInstanceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314GetInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
  describeRoute({
    operationId: 'GetInstance',
    description: 'Gets information about a specified instance.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetInstanceResponseSchema) } },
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.GetInstance'),
    }),
  ),
  validator('json', GetInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
