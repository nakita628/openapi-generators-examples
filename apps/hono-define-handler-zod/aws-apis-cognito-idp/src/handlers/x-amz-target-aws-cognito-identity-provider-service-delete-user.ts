import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
