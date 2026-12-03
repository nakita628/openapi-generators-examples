import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteUserPoolClientHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    postXAmzTargetAWSCognitoIdentityProviderServiceDeleteUserPoolClientHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
