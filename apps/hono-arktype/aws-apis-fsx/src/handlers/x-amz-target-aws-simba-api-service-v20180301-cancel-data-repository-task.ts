import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelDataRepositoryTaskRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CancelDataRepositoryTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CancelDataRepositoryTask',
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
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CancelDataRepositoryTask'",
    }),
  ),
  sValidator('json', CancelDataRepositoryTaskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
