import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeResourceServerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    postXAmzTargetAWSCognitoIdentityProviderServiceDescribeResourceServerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
