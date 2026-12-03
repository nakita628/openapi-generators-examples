import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminDeleteUserAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
