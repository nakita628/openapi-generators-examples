import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminLinkProviderForUserHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminLinkProviderForUser',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminLinkProviderForUserHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
