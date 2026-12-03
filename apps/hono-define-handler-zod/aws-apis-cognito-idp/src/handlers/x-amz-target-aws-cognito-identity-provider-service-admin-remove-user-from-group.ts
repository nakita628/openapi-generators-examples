import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminRemoveUserFromGroupHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
