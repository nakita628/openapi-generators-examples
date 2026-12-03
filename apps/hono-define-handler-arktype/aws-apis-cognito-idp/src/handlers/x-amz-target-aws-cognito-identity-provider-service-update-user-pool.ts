import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateUserPool',
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateUserPoolHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
