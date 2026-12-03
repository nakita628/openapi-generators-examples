import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteGroupMembershipRequestSchema } from '../components'

export const xAmzTargetAwsIdentityStoreDeleteGroupMembershipHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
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
      'x-amz-target': "'AWSIdentityStore.DeleteGroupMembership'",
    }),
  ),
  sValidator('json', DeleteGroupMembershipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
