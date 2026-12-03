import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceUnlinkIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity',
  postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
