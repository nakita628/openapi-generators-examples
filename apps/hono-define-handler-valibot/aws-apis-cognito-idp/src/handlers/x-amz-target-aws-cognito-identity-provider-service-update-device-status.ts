import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateDeviceStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
