import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminSetUserSettingsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserSettingsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
