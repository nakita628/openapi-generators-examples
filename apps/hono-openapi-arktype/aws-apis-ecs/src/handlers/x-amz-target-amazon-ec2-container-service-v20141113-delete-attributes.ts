import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.DeleteAttributes'",
    }),
  ),
  validator('json', DeleteAttributesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
