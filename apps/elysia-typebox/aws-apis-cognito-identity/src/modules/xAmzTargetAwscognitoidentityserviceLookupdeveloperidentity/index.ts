import { Elysia } from 'elysia'
import {
  DeveloperUserIdentifierSchema,
  DeveloperUserIdentifierListSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LookupDeveloperIdentityInputSchema,
  LookupDeveloperIdentityResponseSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeySchema,
  QueryLimitSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceLookupdeveloperidentityModel } from './model'

export const xAmzTargetAwscognitoidentityserviceLookupdeveloperidentity = new Elysia()
  .model({
    DeveloperUserIdentifier: DeveloperUserIdentifierSchema,
    DeveloperUserIdentifierList: DeveloperUserIdentifierListSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LookupDeveloperIdentityInput: LookupDeveloperIdentityInputSchema,
    LookupDeveloperIdentityResponse: LookupDeveloperIdentityResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKey: PaginationKeySchema,
    QueryLimit: QueryLimitSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceLookupdeveloperidentityModel.LookupDeveloperIdentityHeaders,
      body: 'LookupDeveloperIdentityInput',
      response: {
        200: 'LookupDeveloperIdentityResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the <code>IdentityID</code> associated with a <code>DeveloperUserIdentifier</code> or the list of <code>DeveloperUserIdentifier</code> values associated with an <code>IdentityId</code> for an existing identity. Either <code>IdentityID</code> or <code>DeveloperUserIdentifier</code> must not be null. If you supply only one of these values, the other value will be searched in the database and returned as a part of the response. If you supply both, <code>DeveloperUserIdentifier</code> will be matched against <code>IdentityID</code>. If the values are verified against the database, the response returns both values and is the same as the request. Otherwise a <code>ResourceConflictException</code> is thrown.</p> <p> <code>LookupDeveloperIdentity</code> is intended for low-throughput control plane operations: for example, to enable customer service to locate an identity ID by username. If you are using it for higher-volume operations such as user authentication, your requests are likely to be throttled. <a>GetOpenIdTokenForDeveloperIdentity</a> is a better option for higher-volume operations for user authentication.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'LookupDeveloperIdentity',
      },
    },
  )
