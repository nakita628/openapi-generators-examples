import { Elysia } from 'elysia'
import {
  DeleteUserPoolDomainRequestSchema,
  DeleteUserPoolDomainResponseSchema,
  DomainTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDeleteuserpooldomainModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDeleteuserpooldomain = new Elysia()
  .model({
    DeleteUserPoolDomainRequest: DeleteUserPoolDomainRequestSchema,
    DeleteUserPoolDomainResponse: DeleteUserPoolDomainResponseSchema,
    DomainType: DomainTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolDomain',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDeleteuserpooldomainModel.DeleteUserPoolDomainHeaders,
      body: 'DeleteUserPoolDomainRequest',
      response: {
        200: 'DeleteUserPoolDomainResponse',
        480: 'NotAuthorizedException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Deletes a domain for a user pool.',
        operationId: 'DeleteUserPoolDomain',
      },
    },
  )
