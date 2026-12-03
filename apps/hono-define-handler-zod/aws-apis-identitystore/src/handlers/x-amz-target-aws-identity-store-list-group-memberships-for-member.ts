import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreListGroupMembershipsForMemberHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
  postXAmzTargetAWSIdentityStoreListGroupMembershipsForMemberHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
