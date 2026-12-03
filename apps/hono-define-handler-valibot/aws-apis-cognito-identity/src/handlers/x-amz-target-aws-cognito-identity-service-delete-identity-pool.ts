import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceDeleteIdentityPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool',
  postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
