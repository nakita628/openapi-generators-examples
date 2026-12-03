import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
