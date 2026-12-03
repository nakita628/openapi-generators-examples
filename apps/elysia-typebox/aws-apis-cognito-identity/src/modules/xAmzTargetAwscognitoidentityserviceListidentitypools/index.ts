import { Elysia } from 'elysia'
import {
  IdentityPoolIdSchema,
  IdentityPoolNameSchema,
  IdentityPoolShortDescriptionSchema,
  IdentityPoolsListSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  ListIdentityPoolsInputSchema,
  ListIdentityPoolsResponseSchema,
  NotAuthorizedExceptionSchema,
  PaginationKeySchema,
  QueryLimitSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceListidentitypoolsModel } from './model'

export const xAmzTargetAwscognitoidentityserviceListidentitypools = new Elysia()
  .model({
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityPoolName: IdentityPoolNameSchema,
    IdentityPoolShortDescription: IdentityPoolShortDescriptionSchema,
    IdentityPoolsList: IdentityPoolsListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListIdentityPoolsInput: ListIdentityPoolsInputSchema,
    ListIdentityPoolsResponse: ListIdentityPoolsResponseSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PaginationKey: PaginationKeySchema,
    QueryLimit: QueryLimitSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwscognitoidentityserviceListidentitypoolsModel.ListIdentityPoolsQuery,
      headers: XAmzTargetAwscognitoidentityserviceListidentitypoolsModel.ListIdentityPoolsHeaders,
      body: 'ListIdentityPoolsInput',
      response: {
        200: 'ListIdentityPoolsResponse',
        480: 'InvalidParameterException',
        481: 'NotAuthorizedException',
        482: 'TooManyRequestsException',
        483: 'ResourceNotFoundException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists all of the Cognito identity pools registered for your account.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'ListIdentityPools',
      },
    },
  )
