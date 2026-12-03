import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateResourceServerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateResourceServer',
    postXAmzTargetAWSCognitoIdentityProviderServiceUpdateResourceServerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
