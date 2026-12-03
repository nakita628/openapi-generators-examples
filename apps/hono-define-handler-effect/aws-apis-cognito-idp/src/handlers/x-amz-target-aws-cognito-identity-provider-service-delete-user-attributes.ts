import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteUserAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
    postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
