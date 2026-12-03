import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreDeleteUserHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DeleteUser',
  postXAmzTargetAWSIdentityStoreDeleteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
