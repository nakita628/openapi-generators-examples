import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminConfirmSignUpHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminConfirmSignUpHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
