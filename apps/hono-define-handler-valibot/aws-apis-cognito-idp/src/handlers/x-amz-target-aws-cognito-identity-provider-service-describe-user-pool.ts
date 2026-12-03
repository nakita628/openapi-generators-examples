import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPool',
  postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
