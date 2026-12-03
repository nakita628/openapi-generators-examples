import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminSetUserMfaPreferenceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserMFAPreferenceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
