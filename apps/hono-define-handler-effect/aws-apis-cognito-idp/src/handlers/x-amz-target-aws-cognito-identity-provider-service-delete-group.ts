import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteGroup',
  postXAmzTargetAWSCognitoIdentityProviderServiceDeleteGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
