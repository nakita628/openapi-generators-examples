import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateIdentityProvider',
    postXAmzTargetAWSCognitoIdentityProviderServiceCreateIdentityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
