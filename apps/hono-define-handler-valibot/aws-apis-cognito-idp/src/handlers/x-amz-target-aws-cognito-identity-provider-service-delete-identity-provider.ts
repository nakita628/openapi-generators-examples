import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    postXAmzTargetAWSCognitoIdentityProviderServiceDeleteIdentityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
