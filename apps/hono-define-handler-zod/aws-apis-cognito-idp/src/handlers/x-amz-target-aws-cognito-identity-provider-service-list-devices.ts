import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListDevicesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListDevicesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListDevices',
  postXAmzTargetAWSCognitoIdentityProviderServiceListDevicesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
