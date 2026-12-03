import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceListIdentityPoolsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
  postXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
