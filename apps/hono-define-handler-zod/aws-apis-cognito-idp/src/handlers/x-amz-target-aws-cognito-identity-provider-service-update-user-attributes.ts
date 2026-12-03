import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateUserAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserAttributes',
    postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
