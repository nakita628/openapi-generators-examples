import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.UntagResource',
  postXAmzTargetAWSCognitoIdentityProviderServiceUntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
