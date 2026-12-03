import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceDescribeIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
  postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
