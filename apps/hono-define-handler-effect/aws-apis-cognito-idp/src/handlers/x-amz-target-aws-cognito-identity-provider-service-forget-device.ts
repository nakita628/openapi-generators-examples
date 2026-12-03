import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceForgetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgetDevice',
  postXAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
