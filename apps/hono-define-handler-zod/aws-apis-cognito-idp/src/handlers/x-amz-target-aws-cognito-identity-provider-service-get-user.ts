import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetUserHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUser',
  postXAmzTargetAWSCognitoIdentityProviderServiceGetUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
