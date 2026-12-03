import { Elysia } from 'elysia'
import {
  EventIdTypeSchema,
  FeedbackValueTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UpdateAuthEventFeedbackRequestSchema,
  UpdateAuthEventFeedbackResponseSchema,
  UserNotFoundExceptionSchema,
  UserPoolAddOnNotEnabledExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceUpdateautheventfeedbackModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceUpdateautheventfeedback = new Elysia()
  .model({
    EventIdType: EventIdTypeSchema,
    FeedbackValueType: FeedbackValueTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateAuthEventFeedbackRequest: UpdateAuthEventFeedbackRequestSchema,
    UpdateAuthEventFeedbackResponse: UpdateAuthEventFeedbackResponseSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolAddOnNotEnabledException: UserPoolAddOnNotEnabledExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateAuthEventFeedback',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceUpdateautheventfeedbackModel.UpdateAuthEventFeedbackHeaders,
      body: 'UpdateAuthEventFeedbackRequest',
      response: {
        200: 'UpdateAuthEventFeedbackResponse',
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
          "<p>Provides the feedback for an authentication event, whether it was from a valid user or not. This feedback is used for improving the risk evaluation decision for the user pool as part of Amazon Cognito advanced security.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'UpdateAuthEventFeedback',
      },
    },
  )
