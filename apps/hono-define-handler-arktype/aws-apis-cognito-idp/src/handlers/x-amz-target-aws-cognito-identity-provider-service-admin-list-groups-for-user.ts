import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminListGroupsForUserHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListGroupsForUser',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminListGroupsForUserHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
