import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetIdentityProviderByIdentifierHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier',
    postXAmzTargetAWSCognitoIdentityProviderServiceGetIdentityProviderByIdentifierHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
