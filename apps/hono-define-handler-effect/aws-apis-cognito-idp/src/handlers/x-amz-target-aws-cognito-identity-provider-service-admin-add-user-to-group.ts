import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminAddUserToGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminAddUserToGroup',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminAddUserToGroupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
