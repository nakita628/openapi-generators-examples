import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceListResourceServersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListResourceServers',
    postXAmzTargetAWSCognitoIdentityProviderServiceListResourceServersHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
