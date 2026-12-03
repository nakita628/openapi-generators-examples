import { Elysia, t } from 'elysia'
import {
  DeleteUserPoolRequestSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UserImportInProgressExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeleteuserpoolModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeleteuserpool = new Elysia()
  .model({
    DeleteUserPoolRequest: DeleteUserPoolRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserImportInProgressException: UserImportInProgressExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPool',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceDeleteuserpoolModel.DeleteUserPoolHeaders,
      body: 'DeleteUserPoolRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'TooManyRequestsException',
        483: 'NotAuthorizedException',
        484: 'UserImportInProgressException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Deletes the specified Amazon Cognito user pool.',
        operationId: 'DeleteUserPool',
      },
    },
  )
