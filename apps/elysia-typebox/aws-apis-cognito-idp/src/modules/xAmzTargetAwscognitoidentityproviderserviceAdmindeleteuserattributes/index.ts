import { Elysia } from 'elysia'
import {
  AdminDeleteUserAttributesRequestSchema,
  AdminDeleteUserAttributesResponseSchema,
  AttributeNameListTypeSchema,
  AttributeNameTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdmindeleteuserattributesModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdmindeleteuserattributes = new Elysia()
  .model({
    AdminDeleteUserAttributesRequest: AdminDeleteUserAttributesRequestSchema,
    AdminDeleteUserAttributesResponse: AdminDeleteUserAttributesResponseSchema,
    AttributeNameListType: AttributeNameListTypeSchema,
    AttributeNameType: AttributeNameTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminDeleteUserAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdmindeleteuserattributesModel.AdminDeleteUserAttributesHeaders,
      body: 'AdminDeleteUserAttributesRequest',
      response: {
        200: 'AdminDeleteUserAttributesResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'UserNotFoundException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the user attributes in a user pool as an administrator. Works on any user.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminDeleteUserAttributes',
      },
    },
  )
