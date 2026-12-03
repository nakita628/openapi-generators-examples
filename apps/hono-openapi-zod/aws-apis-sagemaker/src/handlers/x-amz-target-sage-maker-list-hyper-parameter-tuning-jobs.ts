import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListHyperParameterTuningJobs'),
    }),
  ),
  validator('json', ListHyperParameterTuningJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
