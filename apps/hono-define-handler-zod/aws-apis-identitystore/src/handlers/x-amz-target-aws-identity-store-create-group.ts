import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreCreateGroupHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreCreateGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.CreateGroup',
  postXAmzTargetAWSIdentityStoreCreateGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
