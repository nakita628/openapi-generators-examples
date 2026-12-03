import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListGroupsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListGroups',
  postXAmzTargetAWSCognitoIdentityProviderServiceListGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
