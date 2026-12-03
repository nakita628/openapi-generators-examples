import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreListGroupMembershipsHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreListGroupMembershipsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
  postXAmzTargetAWSIdentityStoreListGroupMembershipsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
