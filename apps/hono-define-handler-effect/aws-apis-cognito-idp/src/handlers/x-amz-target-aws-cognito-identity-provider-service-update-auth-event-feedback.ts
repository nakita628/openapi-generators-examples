import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
    postXAmzTargetAWSCognitoIdentityProviderServiceUpdateAuthEventFeedbackHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
