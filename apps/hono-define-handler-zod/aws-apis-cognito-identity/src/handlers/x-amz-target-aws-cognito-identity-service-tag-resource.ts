import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceTagResourceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.TagResource',
  postXAmzTargetAWSCognitoIdentityServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
