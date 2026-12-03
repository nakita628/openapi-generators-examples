import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminInitiateAuthHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminInitiateAuth',
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
