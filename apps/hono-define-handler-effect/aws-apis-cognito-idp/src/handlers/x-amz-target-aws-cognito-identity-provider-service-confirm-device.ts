import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
