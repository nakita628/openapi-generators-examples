import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminDisableProviderForUserHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDisableProviderForUser',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminDisableProviderForUserHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
