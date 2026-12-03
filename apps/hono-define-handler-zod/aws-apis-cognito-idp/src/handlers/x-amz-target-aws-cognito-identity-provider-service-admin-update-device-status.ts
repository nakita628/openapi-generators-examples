import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
