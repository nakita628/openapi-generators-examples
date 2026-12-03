import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeHyperParameterTuningJob'),
    }),
  ),
  validator('json', DescribeHyperParameterTuningJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
