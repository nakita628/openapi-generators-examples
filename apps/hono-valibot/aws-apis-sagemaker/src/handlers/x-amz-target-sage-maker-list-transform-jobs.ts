import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListTransformJobsRequestSchema } from '../components'

export const xAmzTargetSageMakerListTransformJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTransformJobs',
  sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.ListTransformJobs'),
    }),
  ),
  sValidator('json', ListTransformJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
