import { Elysia } from 'elysia'
import {
  AdminUpdateAuthEventFeedbackRequestSchema,
  AdminUpdateAuthEventFeedbackResponseSchema,
  EventIdTypeSchema,
  FeedbackValueTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolAddOnNotEnabledExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminupdateautheventfeedbackModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminupdateautheventfeedback = new Elysia()
  .model({
    AdminUpdateAuthEventFeedbackRequest: AdminUpdateAuthEventFeedbackRequestSchema,
    AdminUpdateAuthEventFeedbackResponse: AdminUpdateAuthEventFeedbackResponseSchema,
    EventIdType: EventIdTypeSchema,
    FeedbackValueType: FeedbackValueTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolAddOnNotEnabledException: UserPoolAddOnNotEnabledExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateAuthEventFeedback',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminupdateautheventfeedbackModel.AdminUpdateAuthEventFeedbackHeaders,
      body: 'AdminUpdateAuthEventFeedbackRequest',
      response: {
        200: 'AdminUpdateAuthEventFeedbackResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'UserNotFoundException',
        485: 'UserPoolAddOnNotEnabledException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides feedback for an authentication event indicating if it was from a valid user. This feedback is used for improving the risk evaluation decision for the user pool as part of Amazon Cognito advanced security.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminUpdateAuthEventFeedback',
      },
    },
  )
