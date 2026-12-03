import { Elysia } from 'elysia'
import {
  AdminConfirmSignUpRequestSchema,
  AdminConfirmSignUpResponseSchema,
  ClientMetadataTypeSchema,
  InternalErrorExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyFailedAttemptsExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnexpectedLambdaExceptionSchema,
  UserLambdaValidationExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminconfirmsignupModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminconfirmsignup = new Elysia()
  .model({
    AdminConfirmSignUpRequest: AdminConfirmSignUpRequestSchema,
    AdminConfirmSignUpResponse: AdminConfirmSignUpResponseSchema,
    ClientMetadataType: ClientMetadataTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidLambdaResponseException: InvalidLambdaResponseExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyFailedAttemptsException: TooManyFailedAttemptsExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnexpectedLambdaException: UnexpectedLambdaExceptionSchema,
    UserLambdaValidationException: UserLambdaValidationExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminConfirmSignUp',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminconfirmsignupModel.AdminConfirmSignUpHeaders,
      body: 'AdminConfirmSignUpRequest',
      response: {
        200: 'AdminConfirmSignUpResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'UnexpectedLambdaException',
        483: 'UserLambdaValidationException',
        484: 'NotAuthorizedException',
        485: 'TooManyFailedAttemptsException',
        486: 'InvalidLambdaResponseException',
        487: 'TooManyRequestsException',
        488: 'LimitExceededException',
        489: 'UserNotFoundException',
        490: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Confirms user registration as an admin without using a confirmation code. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminConfirmSignUp',
      },
    },
  )
