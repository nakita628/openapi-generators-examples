import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceUpdateIdentityPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool',
  postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
