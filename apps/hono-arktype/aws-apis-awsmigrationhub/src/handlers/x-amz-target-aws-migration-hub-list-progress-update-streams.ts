import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListProgressUpdateStreamsRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubListProgressUpdateStreamsHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.ListProgressUpdateStreams',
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
      'x-amz-target': "'AWSMigrationHub.ListProgressUpdateStreams'",
    }),
  ),
  sValidator('json', ListProgressUpdateStreamsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
