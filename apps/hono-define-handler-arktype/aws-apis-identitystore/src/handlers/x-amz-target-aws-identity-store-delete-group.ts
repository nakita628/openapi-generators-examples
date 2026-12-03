import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreDeleteGroupHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreDeleteGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DeleteGroup',
  postXAmzTargetAWSIdentityStoreDeleteGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
