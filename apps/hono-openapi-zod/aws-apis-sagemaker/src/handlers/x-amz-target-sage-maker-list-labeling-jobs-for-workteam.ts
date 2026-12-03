import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ListLabelingJobsForWorkteamResponseSchema,
  ListLabelingJobsForWorkteamRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListLabelingJobsForWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
  describeRoute({
    operationId: 'ListLabelingJobsForWorkteam',
    description: 'Gets a list of labeling jobs assigned to a specified work team.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListLabelingJobsForWorkteamResponseSchema) },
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
      'x-amz-target': z.literal('SageMaker.ListLabelingJobsForWorkteam'),
    }),
  ),
  validator('json', ListLabelingJobsForWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
