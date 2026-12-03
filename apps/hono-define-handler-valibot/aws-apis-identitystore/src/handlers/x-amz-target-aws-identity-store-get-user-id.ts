import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreGetUserIdHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreGetUserIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetUserId',
  postXAmzTargetAWSIdentityStoreGetUserIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
