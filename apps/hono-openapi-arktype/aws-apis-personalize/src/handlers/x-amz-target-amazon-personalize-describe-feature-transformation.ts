import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeFeatureTransformationResponseSchema,
  DescribeFeatureTransformationRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeFeatureTransformationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeFeatureTransformation',
  describeRoute({
    operationId: 'DescribeFeatureTransformation',
    description: 'Describes the given feature transformation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeFeatureTransformationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonPersonalize.DescribeFeatureTransformation'",
    }),
  ),
  validator('json', DescribeFeatureTransformationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
