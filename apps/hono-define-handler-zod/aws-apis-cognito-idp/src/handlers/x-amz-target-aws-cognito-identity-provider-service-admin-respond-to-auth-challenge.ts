import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminRespondToAuthChallengeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminRespondToAuthChallengeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
