import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreCreateUserHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.CreateUser',
  postXAmzTargetAWSIdentityStoreCreateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
