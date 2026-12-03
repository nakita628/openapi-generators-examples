import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetUserAttributeVerificationCodeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode',
    postXAmzTargetAWSCognitoIdentityProviderServiceGetUserAttributeVerificationCodeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
