import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  ListInstancesResponseSchema,
  ListInstancesRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
  describeRoute({
    operationId: 'ListInstances',
    description:
      'Lists summary information about the instances that you registered by using a specified service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInstancesResponseSchema) } },
      },
      '480': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
      },
      '481': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListInstances'),
    }),
  ),
  validator('json', ListInstancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
