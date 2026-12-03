import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceTagResourceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.TagResource',
  postXAmzTargetAWSCognitoIdentityProviderServiceTagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
