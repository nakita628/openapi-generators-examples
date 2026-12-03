import { Elysia, t } from 'elysia'
import {
  DeleteResourceServerRequestSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceServerIdentifierTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeleteresourceserverModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeleteresourceserver = new Elysia()
  .model({
    DeleteResourceServerRequest: DeleteResourceServerRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceServerIdentifierType: ResourceServerIdentifierTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteResourceServer',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDeleteresourceserverModel.DeleteResourceServerHeaders,
      body: 'DeleteResourceServerRequest',
      response: {
        200: t.Void(),
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Deletes a resource server.',
        operationId: 'DeleteResourceServer',
      },
    },
  )
