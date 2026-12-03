import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceForgotPasswordHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ForgotPassword',
  postXAmzTargetAWSCognitoIdentityProviderServiceForgotPasswordHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
