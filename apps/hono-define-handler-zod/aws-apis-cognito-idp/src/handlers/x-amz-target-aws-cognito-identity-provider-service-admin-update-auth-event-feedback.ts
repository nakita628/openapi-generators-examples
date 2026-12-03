import { Hono } from 'hono'
import { postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackHandler } from '../routes'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
    postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateAuthEventFeedbackHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
