import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeAutoMLJobResponseSchema,
  DescribeAutoMLJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAutoMLJob',
  describeRoute({
    operationId: 'DescribeAutoMLJob',
    description: 'Returns information about an Amazon SageMaker AutoML job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAutoMLJobResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeAutoMLJob'",
    }),
  ),
  validator('json', DescribeAutoMLJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
