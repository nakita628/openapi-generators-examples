import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAssociateSoftwareTokenHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AssociateSoftwareToken',
    postXAmzTargetAWSCognitoIdentityProviderServiceAssociateSoftwareTokenHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
