import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DescribeLabelingJobResponseSchema,
  DescribeLabelingJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeLabelingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeLabelingJob',
  describeRoute({
    operationId: 'DescribeLabelingJob',
    description: 'Gets information about a labeling job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLabelingJobResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('SageMaker.DescribeLabelingJob'),
    }),
  ),
  validator('json', DescribeLabelingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
