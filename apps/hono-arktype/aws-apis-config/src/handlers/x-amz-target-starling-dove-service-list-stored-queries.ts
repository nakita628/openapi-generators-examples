import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListStoredQueriesRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceListStoredQueriesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.ListStoredQueries',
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
      'x-amz-target': "'StarlingDoveService.ListStoredQueries'",
    }),
  ),
  sValidator('json', ListStoredQueriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
