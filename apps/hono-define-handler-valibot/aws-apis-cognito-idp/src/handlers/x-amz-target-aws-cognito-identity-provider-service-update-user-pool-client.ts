import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateUserPoolClientHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPoolClient',
    postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolClientHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
