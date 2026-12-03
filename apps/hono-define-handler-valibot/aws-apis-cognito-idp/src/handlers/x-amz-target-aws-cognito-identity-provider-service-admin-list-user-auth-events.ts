import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminListUserAuthEventsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminListUserAuthEvents',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminListUserAuthEventsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
