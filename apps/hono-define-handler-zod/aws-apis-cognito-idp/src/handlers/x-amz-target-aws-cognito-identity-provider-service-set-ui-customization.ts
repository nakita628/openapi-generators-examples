import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetUiCustomizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUICustomization',
  postXAmzTargetAWSCognitoIdentityProviderServiceSetUICustomizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
