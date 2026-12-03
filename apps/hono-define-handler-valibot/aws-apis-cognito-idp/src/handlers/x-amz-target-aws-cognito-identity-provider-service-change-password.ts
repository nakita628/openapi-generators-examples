import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceChangePasswordHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
  postXAmzTargetAWSCognitoIdentityProviderServiceChangePasswordHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
