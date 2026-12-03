import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmSignUpHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmSignUpHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
