import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceLookupDeveloperIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
  postXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
