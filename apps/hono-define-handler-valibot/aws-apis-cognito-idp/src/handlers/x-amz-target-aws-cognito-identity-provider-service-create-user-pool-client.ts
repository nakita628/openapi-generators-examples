import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateUserPoolClientHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPoolClient',
    postXAmzTargetAWSCognitoIdentityProviderServiceCreateUserPoolClientHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
