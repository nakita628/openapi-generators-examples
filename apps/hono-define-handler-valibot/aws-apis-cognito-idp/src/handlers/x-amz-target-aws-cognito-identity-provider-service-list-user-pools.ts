import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUserPoolsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPools',
  postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
