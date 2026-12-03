import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceGetIdentityPoolRolesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
  postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
