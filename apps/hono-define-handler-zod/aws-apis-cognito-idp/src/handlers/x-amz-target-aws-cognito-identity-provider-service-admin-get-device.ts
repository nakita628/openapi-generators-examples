import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminGetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetDevice',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
