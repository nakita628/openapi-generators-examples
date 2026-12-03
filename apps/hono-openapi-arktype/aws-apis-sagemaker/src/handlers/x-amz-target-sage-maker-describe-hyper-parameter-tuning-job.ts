import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeHyperParameterTuningJobResponseSchema,
  DescribeHyperParameterTuningJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
  describeRoute({
    operationId: 'DescribeHyperParameterTuningJob',
    description: 'Gets a description of a hyperparameter tuning job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeHyperParameterTuningJobResponseSchema) },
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
      'x-amz-target': "'SageMaker.DescribeHyperParameterTuningJob'",
    }),
  ),
  validator('json', DescribeHyperParameterTuningJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
