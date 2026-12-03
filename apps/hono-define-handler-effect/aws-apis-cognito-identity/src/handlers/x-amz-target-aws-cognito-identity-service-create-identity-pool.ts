import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceCreateIdentityPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool',
  postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
