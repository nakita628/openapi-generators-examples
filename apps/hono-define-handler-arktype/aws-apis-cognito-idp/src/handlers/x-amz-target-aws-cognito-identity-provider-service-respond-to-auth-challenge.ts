import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceRespondToAuthChallengeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
    postXAmzTargetAWSCognitoIdentityProviderServiceRespondToAuthChallengeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
