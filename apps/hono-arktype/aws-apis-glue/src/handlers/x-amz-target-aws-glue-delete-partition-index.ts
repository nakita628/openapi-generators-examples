import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeletePartitionIndexRequestSchema } from '../components'

export const xAmzTargetAwsGlueDeletePartitionIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeletePartitionIndex',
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
      'x-amz-target': "'AWSGlue.DeletePartitionIndex'",
    }),
  ),
  sValidator('json', DeletePartitionIndexRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
