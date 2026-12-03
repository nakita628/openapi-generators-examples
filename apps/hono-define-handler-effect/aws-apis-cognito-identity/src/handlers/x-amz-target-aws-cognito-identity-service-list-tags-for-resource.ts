import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
  postXAmzTargetAWSCognitoIdentityServiceListTagsForResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
