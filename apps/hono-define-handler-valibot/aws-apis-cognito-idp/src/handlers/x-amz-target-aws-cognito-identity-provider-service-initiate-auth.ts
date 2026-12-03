import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceInitiateAuthHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
  postXAmzTargetAWSCognitoIdentityProviderServiceInitiateAuthHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
