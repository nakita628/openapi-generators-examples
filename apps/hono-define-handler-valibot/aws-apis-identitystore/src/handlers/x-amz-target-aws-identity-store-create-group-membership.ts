import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreCreateGroupMembershipHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreCreateGroupMembershipHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
  postXAmzTargetAWSIdentityStoreCreateGroupMembershipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
