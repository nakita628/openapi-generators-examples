import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreListUsersHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreListUsersHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.ListUsers',
  postXAmzTargetAWSIdentityStoreListUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
