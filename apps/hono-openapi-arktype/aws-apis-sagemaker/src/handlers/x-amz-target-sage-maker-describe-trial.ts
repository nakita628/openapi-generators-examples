import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeTrialResponseSchema,
  DescribeTrialRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrial',
  describeRoute({
    operationId: 'DescribeTrial',
    description: "Provides a list of a trial's properties.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTrialResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeTrial'",
    }),
  ),
  validator('json', DescribeTrialRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
