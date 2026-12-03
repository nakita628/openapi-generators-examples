import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteResourceServerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    postXAmzTargetAWSCognitoIdentityProviderServiceDeleteResourceServerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
