import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListHyperParameterTuningJobsResponseSchema,
  ListHyperParameterTuningJobsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListHyperParameterTuningJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHyperParameterTuningJobs',
  describeRoute({
    operationId: 'ListHyperParameterTuningJobs',
    description:
      'Gets a list of <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_HyperParameterTuningJobSummary.html">HyperParameterTuningJobSummary</a> objects that describe the hyperparameter tuning jobs launched in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListHyperParameterTuningJobsResponseSchema) },
        },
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
      'x-amz-target': "'SageMaker.ListHyperParameterTuningJobs'",
    }),
  ),
  validator('json', ListHyperParameterTuningJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
