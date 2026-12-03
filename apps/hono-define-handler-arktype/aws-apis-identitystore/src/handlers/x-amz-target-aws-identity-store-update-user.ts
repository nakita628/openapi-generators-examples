import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreUpdateUserHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreUpdateUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.UpdateUser',
  postXAmzTargetAWSIdentityStoreUpdateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
