import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetShardIteratorInputSchema } from '../components'

export const xAmzTargetDynamoDbStreams20120810GetShardIteratorHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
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
      'x-amz-target': "'DynamoDBStreams_20120810.GetShardIterator'",
    }),
  ),
  sValidator('json', GetShardIteratorInputSchema),
  (c) => { throw new Error('Not implemented') },
)
