import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceVerifySoftwareTokenHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    postXAmzTargetAWSCognitoIdentityProviderServiceVerifySoftwareTokenHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
