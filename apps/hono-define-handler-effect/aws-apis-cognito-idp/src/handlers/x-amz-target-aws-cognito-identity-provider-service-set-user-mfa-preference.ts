import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetUserMfaPreferenceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
    postXAmzTargetAWSCognitoIdentityProviderServiceSetUserMFAPreferenceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
