import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminGetUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminGetUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetUserHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
