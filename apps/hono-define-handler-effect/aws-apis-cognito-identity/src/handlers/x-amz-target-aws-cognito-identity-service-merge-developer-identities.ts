import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceMergeDeveloperIdentitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
  postXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
