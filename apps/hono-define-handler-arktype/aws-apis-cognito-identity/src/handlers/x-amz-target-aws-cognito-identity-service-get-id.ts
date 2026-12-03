import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityServiceGetIdHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityServiceGetIdHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetId',
  postXAmzTargetAWSCognitoIdentityServiceGetIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
