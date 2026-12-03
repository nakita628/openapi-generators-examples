import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetUiCustomizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUICustomization',
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUICustomizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
