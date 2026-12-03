import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminDisableUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableUserHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
