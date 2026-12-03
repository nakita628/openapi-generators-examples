import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminDeleteUserHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
