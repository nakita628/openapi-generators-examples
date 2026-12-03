import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminForgetDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminForgetDevice',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
