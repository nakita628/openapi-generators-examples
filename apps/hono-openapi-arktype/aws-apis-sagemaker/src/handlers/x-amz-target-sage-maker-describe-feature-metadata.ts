import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeFeatureMetadataResponseSchema,
  DescribeFeatureMetadataRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeFeatureMetadataHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFeatureMetadata',
  describeRoute({
    operationId: 'DescribeFeatureMetadata',
    description: 'Shows the metadata for a feature within a feature group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeFeatureMetadataResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeFeatureMetadata'",
    }),
  ),
  validator('json', DescribeFeatureMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
