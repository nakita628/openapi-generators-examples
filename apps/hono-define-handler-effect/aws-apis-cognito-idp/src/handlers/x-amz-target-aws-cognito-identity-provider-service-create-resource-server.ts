import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateResourceServerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateResourceServer',
    postXAmzTargetAWSCognitoIdentityProviderServiceCreateResourceServerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
