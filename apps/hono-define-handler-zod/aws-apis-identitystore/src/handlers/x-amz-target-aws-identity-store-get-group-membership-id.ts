import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreGetGroupMembershipIdHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreGetGroupMembershipIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
  postXAmzTargetAWSIdentityStoreGetGroupMembershipIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
