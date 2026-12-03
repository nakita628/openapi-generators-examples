import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity',
    postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
