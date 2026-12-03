import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmForgotPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    postXAmzTargetAWSCognitoIdentityProviderServiceConfirmForgotPasswordHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
