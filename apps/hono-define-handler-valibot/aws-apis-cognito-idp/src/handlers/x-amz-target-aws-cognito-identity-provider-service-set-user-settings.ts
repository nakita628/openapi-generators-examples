import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetUserSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUserSettingsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
