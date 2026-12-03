import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListBatchInferenceJobsRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeListBatchInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.ListBatchInferenceJobs'",
    }),
  ),
  sValidator('json', ListBatchInferenceJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
