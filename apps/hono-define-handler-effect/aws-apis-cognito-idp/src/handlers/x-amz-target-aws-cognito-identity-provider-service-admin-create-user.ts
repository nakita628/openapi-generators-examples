import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminCreateUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminCreateUserHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
