import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateIdentityProvider',
    postXAmzTargetAWSCognitoIdentityProviderServiceUpdateIdentityProviderHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
