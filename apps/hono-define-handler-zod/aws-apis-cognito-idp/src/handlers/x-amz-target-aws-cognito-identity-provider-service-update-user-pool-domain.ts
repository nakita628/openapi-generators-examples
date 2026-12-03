import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateUserPoolDomainHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolDomain',
    postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolDomainHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
