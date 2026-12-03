import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetUserPoolMfaConfigHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
    postXAmzTargetAWSCognitoIdentityProviderServiceSetUserPoolMfaConfigHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
