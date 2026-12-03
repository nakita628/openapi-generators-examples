import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ListTrainingJobsForHyperParameterTuningJobResponseSchema,
  ListTrainingJobsForHyperParameterTuningJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListTrainingJobsForHyperParameterTuningJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTrainingJobsForHyperParameterTuningJob',
  describeRoute({
    operationId: 'ListTrainingJobsForHyperParameterTuningJob',
    description:
      'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_TrainingJobSummary.html">TrainingJobSummary</a> objects that describe the training jobs that a hyperparameter tuning job launched.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListTrainingJobsForHyperParameterTuningJobResponseSchema),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListTrainingJobsForHyperParameterTuningJob'),
    }),
  ),
  validator('json', ListTrainingJobsForHyperParameterTuningJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
