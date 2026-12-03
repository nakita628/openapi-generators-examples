import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminListDevicesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListDevices',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
