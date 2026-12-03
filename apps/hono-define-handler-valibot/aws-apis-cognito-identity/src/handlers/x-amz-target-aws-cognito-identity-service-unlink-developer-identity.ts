import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceUnlinkDeveloperIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
  postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
