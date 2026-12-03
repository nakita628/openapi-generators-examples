import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetUserPoolMfaConfigHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetUserPoolMfaConfig',
    postXAmzTargetAWSCognitoIdentityProviderServiceGetUserPoolMfaConfigHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
