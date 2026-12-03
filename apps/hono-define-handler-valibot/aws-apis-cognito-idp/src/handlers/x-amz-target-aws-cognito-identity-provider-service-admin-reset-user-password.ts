import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminResetUserPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
