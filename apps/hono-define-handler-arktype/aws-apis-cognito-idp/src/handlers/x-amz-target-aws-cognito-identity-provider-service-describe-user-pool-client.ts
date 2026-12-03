import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserPoolClientHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolClient',
    postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolClientHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
