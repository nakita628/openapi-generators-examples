import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceGetCredentialsForIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
  postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
