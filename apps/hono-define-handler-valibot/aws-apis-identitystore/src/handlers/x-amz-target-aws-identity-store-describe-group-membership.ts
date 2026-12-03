import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreDescribeGroupMembershipHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreDescribeGroupMembershipHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
  postXAmzTargetAWSIdentityStoreDescribeGroupMembershipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
