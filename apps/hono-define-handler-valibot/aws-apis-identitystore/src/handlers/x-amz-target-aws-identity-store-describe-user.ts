import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreDescribeUserHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreDescribeUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DescribeUser',
  postXAmzTargetAWSIdentityStoreDescribeUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
