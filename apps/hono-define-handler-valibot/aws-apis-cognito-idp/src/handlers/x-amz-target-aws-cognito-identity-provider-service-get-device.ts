import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetDevice',
  postXAmzTargetAWSCognitoIdentityProviderServiceGetDeviceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
