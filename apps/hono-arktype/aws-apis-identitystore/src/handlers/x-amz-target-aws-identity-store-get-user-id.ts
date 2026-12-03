import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetUserIdRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreGetUserIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetUserId',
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
      'x-amz-target': "'AWSIdentityStore.GetUserId'",
    }),
  ),
  sValidator('json', GetUserIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
