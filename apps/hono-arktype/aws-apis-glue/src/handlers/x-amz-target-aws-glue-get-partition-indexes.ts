import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPartitionIndexesRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetPartitionIndexesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
  sValidator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.GetPartitionIndexes'",
    }),
  ),
  sValidator('json', GetPartitionIndexesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
