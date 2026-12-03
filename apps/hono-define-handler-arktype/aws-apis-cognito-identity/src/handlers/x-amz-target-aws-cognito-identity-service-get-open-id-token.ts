import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceGetOpenIdTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken',
  postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
