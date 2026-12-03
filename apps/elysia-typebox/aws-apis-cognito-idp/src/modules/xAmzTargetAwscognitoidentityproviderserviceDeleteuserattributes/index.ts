import { Elysia } from 'elysia'
import {
  AttributeNameListTypeSchema,
  AttributeNameTypeSchema,
  DeleteUserAttributesRequestSchema,
  DeleteUserAttributesResponseSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeleteuserattributesModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeleteuserattributes = new Elysia()
  .model({
    AttributeNameListType: AttributeNameListTypeSchema,
    AttributeNameType: AttributeNameTypeSchema,
    DeleteUserAttributesRequest: DeleteUserAttributesRequestSchema,
    DeleteUserAttributesResponse: DeleteUserAttributesResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserAttributes',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDeleteuserattributesModel.DeleteUserAttributesHeaders,
      body: 'DeleteUserAttributesRequest',
      response: {
        200: 'DeleteUserAttributesResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'PasswordResetRequiredException',
        485: 'UserNotFoundException',
        486: 'UserNotConfirmedException',
        487: 'InternalErrorException',
        488: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes the attributes for a user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'DeleteUserAttributes',
      },
    },
  )
