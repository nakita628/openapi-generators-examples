import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreGetGroupIdHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreGetGroupIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.GetGroupId',
  postXAmzTargetAWSIdentityStoreGetGroupIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
