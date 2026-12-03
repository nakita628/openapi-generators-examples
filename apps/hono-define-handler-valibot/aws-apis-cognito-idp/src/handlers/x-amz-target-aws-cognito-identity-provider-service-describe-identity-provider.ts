import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    postXAmzTargetAWSCognitoIdentityProviderServiceDescribeIdentityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
