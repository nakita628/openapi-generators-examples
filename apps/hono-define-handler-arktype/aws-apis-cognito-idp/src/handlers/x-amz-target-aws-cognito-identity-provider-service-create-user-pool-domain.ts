import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateUserPoolDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolDomain',
    postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolDomainHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
