import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceGetPrincipalTagAttributeMapHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
