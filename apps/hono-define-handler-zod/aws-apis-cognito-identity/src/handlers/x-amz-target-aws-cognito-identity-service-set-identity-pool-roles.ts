import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceSetIdentityPoolRolesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
  postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
