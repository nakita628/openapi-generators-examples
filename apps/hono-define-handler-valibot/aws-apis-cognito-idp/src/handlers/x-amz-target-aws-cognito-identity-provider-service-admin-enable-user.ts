import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminEnableUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminEnableUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminEnableUserHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
