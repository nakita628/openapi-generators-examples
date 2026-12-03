import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSignUpHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSignUpHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.SignUp',
  postXAmzTargetAWSCognitoIdentityProviderServiceSignUpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
