import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceDescribeIdentityPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
  postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
