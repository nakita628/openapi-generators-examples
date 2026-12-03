import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeLineageGroupResponseSchema,
  DescribeLineageGroupRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeLineageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeLineageGroup',
  describeRoute({
    operationId: 'DescribeLineageGroup',
    description:
      'Provides a list of properties for the requested lineage group. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLineageGroupResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeLineageGroup'",
    }),
  ),
  validator('json', DescribeLineageGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
