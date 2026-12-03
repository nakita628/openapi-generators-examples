import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUsersInGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUsersInGroup',
  postXAmzTargetAWSCognitoIdentityProviderServiceListUsersInGroupHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
