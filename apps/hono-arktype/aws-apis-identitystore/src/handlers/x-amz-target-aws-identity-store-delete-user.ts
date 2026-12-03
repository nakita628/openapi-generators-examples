import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteUserRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DeleteUser',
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
      'x-amz-target': "'AWSIdentityStore.DeleteUser'",
    }),
  ),
  sValidator('json', DeleteUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
