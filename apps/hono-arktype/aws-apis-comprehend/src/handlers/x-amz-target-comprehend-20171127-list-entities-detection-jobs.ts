import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListEntitiesDetectionJobsRequestSchema } from '../components'

export const xAmzTargetComprehend20171127ListEntitiesDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListEntitiesDetectionJobs',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'Comprehend_20171127.ListEntitiesDetectionJobs'",
    }),
  ),
  sValidator('json', ListEntitiesDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
