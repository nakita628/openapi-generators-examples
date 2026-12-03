import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceResendConfirmationCodeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ResendConfirmationCode',
    postXAmzTargetAWSCognitoIdentityProviderServiceResendConfirmationCodeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
