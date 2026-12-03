import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePartitionIndexRequestSchema } from '../components'

export const xAmzTargetAwsGlueCreatePartitionIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreatePartitionIndex',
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
      'x-amz-target': "'AWSGlue.CreatePartitionIndex'",
    }),
  ),
  sValidator('json', CreatePartitionIndexRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
