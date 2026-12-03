import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceSetPrincipalTagAttributeMapHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
