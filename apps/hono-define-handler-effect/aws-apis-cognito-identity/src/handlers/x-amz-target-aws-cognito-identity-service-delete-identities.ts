import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceDeleteIdentitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
  postXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
