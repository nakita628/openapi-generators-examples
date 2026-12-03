import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeModelCardResponseSchema,
  DescribeModelCardRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCard',
  describeRoute({
    operationId: 'DescribeModelCard',
    description:
      'Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeModelCardResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeModelCard'",
    }),
  ),
  validator('json', DescribeModelCardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
