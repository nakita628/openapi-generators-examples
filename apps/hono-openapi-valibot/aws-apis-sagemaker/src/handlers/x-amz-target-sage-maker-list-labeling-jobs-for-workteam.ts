import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.ListLabelingJobsForWorkteam'),
    }),
  ),
  validator('json', ListLabelingJobsForWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
