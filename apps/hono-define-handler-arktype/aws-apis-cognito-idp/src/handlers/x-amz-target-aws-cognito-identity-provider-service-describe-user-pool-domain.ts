import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserPoolDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserPoolDomain',
    postXAmzTargetAWSCognitoIdentityProviderServiceDescribeUserPoolDomainHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
