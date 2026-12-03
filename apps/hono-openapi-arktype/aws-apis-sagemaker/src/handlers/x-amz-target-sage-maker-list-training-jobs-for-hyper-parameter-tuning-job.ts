import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListTrainingJobsForHyperParameterTuningJob'",
    }),
  ),
  validator('json', ListTrainingJobsForHyperParameterTuningJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
