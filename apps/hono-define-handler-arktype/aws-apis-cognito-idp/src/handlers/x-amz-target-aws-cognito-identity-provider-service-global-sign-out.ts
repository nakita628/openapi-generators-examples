import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGlobalSignOutHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
  postXAmzTargetAWSCognitoIdentityProviderServiceGlobalSignOutHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
