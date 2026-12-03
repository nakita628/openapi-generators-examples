import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
  postXAmzTargetAWSCognitoIdentityServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
