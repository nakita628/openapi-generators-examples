import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceVerifyUserAttributeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    postXAmzTargetAWSCognitoIdentityProviderServiceVerifyUserAttributeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
