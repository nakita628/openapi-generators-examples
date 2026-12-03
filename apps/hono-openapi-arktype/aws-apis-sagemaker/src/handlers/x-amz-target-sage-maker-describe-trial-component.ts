import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeTrialComponentResponseSchema,
  DescribeTrialComponentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
  describeRoute({
    operationId: 'DescribeTrialComponent',
    description: "Provides a list of a trials component's properties.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTrialComponentResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeTrialComponent'",
    }),
  ),
  validator('json', DescribeTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
