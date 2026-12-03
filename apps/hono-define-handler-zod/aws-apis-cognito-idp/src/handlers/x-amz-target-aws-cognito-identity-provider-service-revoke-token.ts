import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceRevokeTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.RevokeToken',
  postXAmzTargetAWSCognitoIdentityProviderServiceRevokeTokenHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
