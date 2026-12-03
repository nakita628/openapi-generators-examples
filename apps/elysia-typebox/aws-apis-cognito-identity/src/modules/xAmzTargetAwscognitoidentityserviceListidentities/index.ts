import { Elysia } from 'elysia'
import {
  DateTypeSchema,
  HideDisabledSchema,
  IdentitiesListSchema,
  IdentityDescriptionSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  IdentityProviderNameSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListIdentitiesInputSchema,
  ListIdentitiesResponseSchema,
  LoginsListSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeySchema,
  QueryLimitSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceListidentitiesModel } from './model'

export const xAmzTargetAwscognitoidentityserviceListidentities = new Elysia()
  .model({
    DateType: DateTypeSchema,
    HideDisabled: HideDisabledSchema,
    IdentitiesList: IdentitiesListSchema,
    IdentityDescription: IdentityDescriptionSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityProviderName: IdentityProviderNameSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListIdentitiesInput: ListIdentitiesInputSchema,
    ListIdentitiesResponse: ListIdentitiesResponseSchema,
    LoginsList: LoginsListSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKey: PaginationKeySchema,
    QueryLimit: QueryLimitSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.ListIdentities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceListidentitiesModel.ListIdentitiesHeaders,
    body: 'ListIdentitiesInput',
    response: {
      200: 'ListIdentitiesResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'TooManyRequestsException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the identities in an identity pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
      operationId: 'ListIdentities',
    },
  })
