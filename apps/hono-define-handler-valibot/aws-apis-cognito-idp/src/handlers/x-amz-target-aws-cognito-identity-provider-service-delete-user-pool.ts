import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
