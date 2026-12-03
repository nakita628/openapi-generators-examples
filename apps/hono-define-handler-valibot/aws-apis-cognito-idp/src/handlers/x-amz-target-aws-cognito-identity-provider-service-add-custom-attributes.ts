import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAddCustomAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AddCustomAttributes',
    postXAmzTargetAWSCognitoIdentityProviderServiceAddCustomAttributesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
