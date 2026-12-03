import { Elysia } from 'elysia'
import {
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateIdentityProviderConfigurationResponseSchema,
} from '../../components/schemas'
import { UpdateidentityproviderconfigurationModel } from './model'

export const updateidentityproviderconfiguration = new Elysia()
  .model({
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateIdentityProviderConfigurationResponse: UpdateIdentityProviderConfigurationResponseSchema,
  })
  .post('/updateIdentityProviderConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateidentityproviderconfigurationModel.UpdateIdentityProviderConfigurationHeaders,
    body: UpdateidentityproviderconfigurationModel.UpdateIdentityProviderConfigurationBody,
    response: {
      200: 'UpdateIdentityProviderConfigurationResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the identity provider configuration for the fleet.',
      operationId: 'UpdateIdentityProviderConfiguration',
    },
  })
