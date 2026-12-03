import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListUsersHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUsersHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsers',
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
