import { Elysia } from 'elysia'
import {
  DescribeResourceServerRequestSchema,
  DescribeResourceServerResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceServerIdentifierTypeSchema,
  ResourceServerNameTypeSchema,
  ResourceServerScopeDescriptionTypeSchema,
  ResourceServerScopeListTypeSchema,
  ResourceServerScopeNameTypeSchema,
  ResourceServerScopeTypeSchema,
  ResourceServerTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDescriberesourceserverModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDescriberesourceserver = new Elysia()
  .model({
    DescribeResourceServerRequest: DescribeResourceServerRequestSchema,
    DescribeResourceServerResponse: DescribeResourceServerResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceServerIdentifierType: ResourceServerIdentifierTypeSchema,
    ResourceServerNameType: ResourceServerNameTypeSchema,
    ResourceServerScopeDescriptionType: ResourceServerScopeDescriptionTypeSchema,
    ResourceServerScopeListType: ResourceServerScopeListTypeSchema,
    ResourceServerScopeNameType: ResourceServerScopeNameTypeSchema,
    ResourceServerScopeType: ResourceServerScopeTypeSchema,
    ResourceServerType: ResourceServerTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeResourceServer',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDescriberesourceserverModel.DescribeResourceServerHeaders,
      body: 'DescribeResourceServerRequest',
      response: {
        200: 'DescribeResourceServerResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Describes a resource server.',
        operationId: 'DescribeResourceServer',
      },
    },
  )
