import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
