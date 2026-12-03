import { Hono } from 'hono'
import { postXAmzTargetAWSIdentityStoreDescribeGroupHandler } from '../routes'

export const xAmzTargetAwsIdentityStoreDescribeGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSIdentityStore.DescribeGroup',
  postXAmzTargetAWSIdentityStoreDescribeGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
