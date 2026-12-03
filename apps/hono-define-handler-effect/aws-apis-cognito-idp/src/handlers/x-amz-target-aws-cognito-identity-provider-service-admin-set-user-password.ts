import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminSetUserPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserPassword',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
