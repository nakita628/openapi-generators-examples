import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteUserPoolDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolDomainHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
