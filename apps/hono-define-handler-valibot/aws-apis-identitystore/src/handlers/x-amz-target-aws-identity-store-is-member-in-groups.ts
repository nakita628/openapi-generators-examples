import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreIsMemberInGroupsHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreIsMemberInGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
  postXAmzTargetAWSIdentityStoreIsMemberInGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
