import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateGroup',
  postXAmzTargetAWSCognitoIdentityProviderServiceCreateGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
