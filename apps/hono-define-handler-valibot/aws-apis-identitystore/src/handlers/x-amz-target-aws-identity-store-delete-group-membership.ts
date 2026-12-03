import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreDeleteGroupMembershipHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreDeleteGroupMembershipHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
  postXAmzTargetAWSIdentityStoreDeleteGroupMembershipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
