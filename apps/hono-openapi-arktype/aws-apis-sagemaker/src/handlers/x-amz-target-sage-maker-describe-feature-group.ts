import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeFeatureGroupResponseSchema,
  DescribeFeatureGroupRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeFeatureGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFeatureGroup',
  describeRoute({
    operationId: 'DescribeFeatureGroup',
    description:
      'Use this operation to describe a <code>FeatureGroup</code>. The response includes information on the creation time, <code>FeatureGroup</code> name, the unique identifier for each <code>FeatureGroup</code>, and more.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeFeatureGroupResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeFeatureGroup'",
    }),
  ),
  validator('json', DescribeFeatureGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
