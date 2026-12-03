import { Elysia } from 'elysia'
import {
  AttributeMappingTypeSchema,
  DateTypeSchema,
  DescribeIdentityProviderRequestSchema,
  DescribeIdentityProviderResponseSchema,
  IdentityProviderTypeSchema,
  IdentityProviderTypeTypeSchema,
  IdpIdentifierTypeSchema,
  IdpIdentifiersListTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ProviderDetailsTypeSchema,
  ProviderNameTypeSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceDescribeidentityproviderModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceDescribeidentityprovider = new Elysia()
  .model({
    AttributeMappingType: AttributeMappingTypeSchema,
    DateType: DateTypeSchema,
    DescribeIdentityProviderRequest: DescribeIdentityProviderRequestSchema,
    DescribeIdentityProviderResponse: DescribeIdentityProviderResponseSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    IdentityProviderTypeType: IdentityProviderTypeTypeSchema,
    IdpIdentifierType: IdpIdentifierTypeSchema,
    IdpIdentifiersListType: IdpIdentifiersListTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ProviderDetailsType: ProviderDetailsTypeSchema,
    ProviderNameType: ProviderNameTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeIdentityProvider',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceDescribeidentityproviderModel.DescribeIdentityProviderHeaders,
      body: 'DescribeIdentityProviderRequest',
      response: {
        200: 'DescribeIdentityProviderResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description: 'Gets information about a specific IdP.',
        operationId: 'DescribeIdentityProvider',
      },
    },
  )
