import { Elysia } from 'elysia'
import {
  DomainNameSchema,
  EwsAvailabilityProviderSchema,
  ExternalUserNameSchema,
  InvalidParameterExceptionSchema,
  LambdaArnSchema,
  LambdaAvailabilityProviderSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PasswordSchema,
  ResourceNotFoundExceptionSchema,
  UpdateAvailabilityConfigurationRequestSchema,
  UpdateAvailabilityConfigurationResponseSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceUpdateavailabilityconfigurationModel } from './model'

export const xAmzTargetWorkmailserviceUpdateavailabilityconfiguration = new Elysia()
  .model({
    DomainName: DomainNameSchema,
    EwsAvailabilityProvider: EwsAvailabilityProviderSchema,
    ExternalUserName: ExternalUserNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LambdaArn: LambdaArnSchema,
    LambdaAvailabilityProvider: LambdaAvailabilityProviderSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Password: PasswordSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateAvailabilityConfigurationRequest: UpdateAvailabilityConfigurationRequestSchema,
    UpdateAvailabilityConfigurationResponse: UpdateAvailabilityConfigurationResponseSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceUpdateavailabilityconfigurationModel.UpdateAvailabilityConfigurationHeaders,
      body: 'UpdateAvailabilityConfigurationRequest',
      response: {
        200: 'UpdateAvailabilityConfigurationResponse',
        480: 'OrganizationNotFoundException',
        481: 'OrganizationStateException',
        482: 'ResourceNotFoundException',
        483: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          'Updates an existing <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
        operationId: 'UpdateAvailabilityConfiguration',
      },
    },
  )
