import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListScheduledQueriesRequestSchema } from '../components'

export const xAmzTargetTimestream20181101ListScheduledQueriesHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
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
      'x-amz-target': "'Timestream_20181101.ListScheduledQueries'",
    }),
  ),
  sValidator('json', ListScheduledQueriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
