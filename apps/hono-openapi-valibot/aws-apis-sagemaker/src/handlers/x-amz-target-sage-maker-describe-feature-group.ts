import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeFeatureGroup'),
    }),
  ),
  validator('json', DescribeFeatureGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
