import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteTableRequestSchema } from '../components'

export const xAmzTargetAwsGlueDeleteTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteTable',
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
      'x-amz-target': "'AWSGlue.DeleteTable'",
    }),
  ),
  sValidator('json', DeleteTableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
