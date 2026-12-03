import { Elysia } from 'elysia'
import {
  DescribeIdentityProviderConfigurationResponseSchema,
  IdentityProviderTypeSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SamlMetadataSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DescribeidentityproviderconfigurationModel } from './model'

export const describeidentityproviderconfiguration = new Elysia()
  .model({
    DescribeIdentityProviderConfigurationResponse:
      DescribeIdentityProviderConfigurationResponseSchema,
    IdentityProviderType: IdentityProviderTypeSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SamlMetadata: SamlMetadataSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/describeIdentityProviderConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      DescribeidentityproviderconfigurationModel.DescribeIdentityProviderConfigurationHeaders,
    body: DescribeidentityproviderconfigurationModel.DescribeIdentityProviderConfigurationBody,
    response: {
      200: 'DescribeIdentityProviderConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describes the identity provider configuration of the specified fleet.',
      operationId: 'DescribeIdentityProviderConfiguration',
    },
  })
