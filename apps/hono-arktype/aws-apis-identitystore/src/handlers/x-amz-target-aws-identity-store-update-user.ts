import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateUserRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreUpdateUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.UpdateUser',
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
      'x-amz-target': "'AWSIdentityStore.UpdateUser'",
    }),
  ),
  sValidator('json', UpdateUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
