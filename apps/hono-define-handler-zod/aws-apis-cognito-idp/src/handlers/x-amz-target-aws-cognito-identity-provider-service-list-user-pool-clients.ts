import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListUserPoolClientsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListUserPoolClients',
    postXAmzTargetAWSCognitoIdentityProviderServiceListUserPoolClientsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
