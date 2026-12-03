import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetGroupMembershipIdRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreGetGroupMembershipIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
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
      'x-amz-target': "'AWSIdentityStore.GetGroupMembershipId'",
    }),
  ),
  sValidator('json', GetGroupMembershipIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
