import { Elysia } from 'elysia'
import {
  DateTypeSchema,
  DescribeIdentityInputSchema,
  IdentityDescriptionSchema,
  IdentityIdSchema,
  IdentityProviderNameSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LoginsListSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceDescribeidentityModel } from './model'

export const xAmzTargetAwscognitoidentityserviceDescribeidentity = new Elysia()
  .model({
    DateType: DateTypeSchema,
    DescribeIdentityInput: DescribeIdentityInputSchema,
    IdentityDescription: IdentityDescriptionSchema,
    IdentityId: IdentityIdSchema,
    IdentityProviderName: IdentityProviderNameSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LoginsList: LoginsListSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceDescribeidentityModel.DescribeIdentityHeaders,
    body: 'DescribeIdentityInput',
    response: {
      200: 'IdentityDescription',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'TooManyRequestsException',
      484: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns metadata related to the given identity, including when the identity was created and any associated linked logins.</p> <p>You must use AWS Developer credentials to call this API.</p>',
      operationId: 'DescribeIdentity',
    },
  })
