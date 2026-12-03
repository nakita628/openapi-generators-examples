import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetGroup',
  postXAmzTargetAWSCognitoIdentityProviderServiceGetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
