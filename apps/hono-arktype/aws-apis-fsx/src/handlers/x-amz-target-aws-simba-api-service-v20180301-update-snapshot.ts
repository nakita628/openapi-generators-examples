import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateSnapshotRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateSnapshot',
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateSnapshot'",
    }),
  ),
  sValidator('json', UpdateSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
