import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateGroup',
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
