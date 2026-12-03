import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonEC2ContainerServiceV20141113.DeleteAttributes'),
    }),
  ),
  validator('json', DeleteAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
