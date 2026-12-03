import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceListIdentitiesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceListIdentitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
  postXAmzTargetAWSCognitoIdentityServiceListIdentitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
