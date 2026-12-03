import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CopyBackupRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CopyBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CopyBackup',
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CopyBackup'",
    }),
  ),
  sValidator('json', CopyBackupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
