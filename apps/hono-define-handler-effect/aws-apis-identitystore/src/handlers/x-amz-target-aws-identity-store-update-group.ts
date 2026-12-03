import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreUpdateGroupHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreUpdateGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.UpdateGroup',
  postXAmzTargetAWSIdentityStoreUpdateGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
