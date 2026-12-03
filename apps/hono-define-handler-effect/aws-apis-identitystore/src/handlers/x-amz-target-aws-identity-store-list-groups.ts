import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreListGroupsHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreListGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.ListGroups',
  postXAmzTargetAWSIdentityStoreListGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
