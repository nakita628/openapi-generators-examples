import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminUserGlobalSignOutHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUserGlobalSignOut',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminUserGlobalSignOutHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
