import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  DeleteAttributesResponseSchema,
  DeleteAttributesRequestSchema,
  TargetNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteAttributesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAttributes',
  describeRoute({
    operationId: 'DeleteAttributes',
    description: 'Deletes one or more custom attributes from an Amazon ECS resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteAttributesResponseSchema) } },
      },
      '480': {
        description: 'ClusterNotFoundException',
        content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'TargetNotFoundException',
        content: { 'application/json': { schema: resolver(TargetNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonEC2ContainerServiceV20141113.DeleteAttributes'),
    }),
  ),
  validator('json', DeleteAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
