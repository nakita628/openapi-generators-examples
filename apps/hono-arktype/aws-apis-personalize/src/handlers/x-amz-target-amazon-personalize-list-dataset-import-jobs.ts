import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListDatasetImportJobsRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeListDatasetImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs',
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
      'x-amz-target': "'AmazonPersonalize.ListDatasetImportJobs'",
    }),
  ),
  sValidator('json', ListDatasetImportJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
