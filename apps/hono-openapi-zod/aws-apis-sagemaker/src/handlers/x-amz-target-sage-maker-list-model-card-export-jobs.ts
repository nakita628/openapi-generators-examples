import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListModelCardExportJobs'),
    }),
  ),
  validator('json', ListModelCardExportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
