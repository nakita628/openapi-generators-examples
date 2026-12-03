import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListIdentityProvidersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    postXAmzTargetAWSCognitoIdentityProviderServiceListIdentityProvidersHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
