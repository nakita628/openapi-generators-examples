import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListModelCardExportJobsResponseSchema,
  ListModelCardExportJobsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelCardExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
  describeRoute({
    operationId: 'ListModelCardExportJobs',
    description: 'List the export jobs for the Amazon SageMaker Model Card.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListModelCardExportJobsResponseSchema) },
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
      'x-amz-target': "'SageMaker.ListModelCardExportJobs'",
    }),
  ),
  validator('json', ListModelCardExportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
