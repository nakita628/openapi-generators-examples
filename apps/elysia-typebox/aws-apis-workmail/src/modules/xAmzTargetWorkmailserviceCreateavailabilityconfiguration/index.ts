import { Elysia } from 'elysia'
import {
  CreateAvailabilityConfigurationRequestSchema,
  CreateAvailabilityConfigurationResponseSchema,
  DomainNameSchema,
  EwsAvailabilityProviderSchema,
  ExternalUserNameSchema,
  IdempotencyClientTokenSchema,
  InvalidParameterExceptionSchema,
  LambdaArnSchema,
  LambdaAvailabilityProviderSchema,
  LimitExceededExceptionSchema,
  NameAvailabilityExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PasswordSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceCreateavailabilityconfigurationModel } from './model'

export const xAmzTargetWorkmailserviceCreateavailabilityconfiguration = new Elysia()
  .model({
    CreateAvailabilityConfigurationRequest: CreateAvailabilityConfigurationRequestSchema,
    CreateAvailabilityConfigurationResponse: CreateAvailabilityConfigurationResponseSchema,
    DomainName: DomainNameSchema,
    EwsAvailabilityProvider: EwsAvailabilityProviderSchema,
    ExternalUserName: ExternalUserNameSchema,
    IdempotencyClientToken: IdempotencyClientTokenSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LambdaArn: LambdaArnSchema,
    LambdaAvailabilityProvider: LambdaAvailabilityProviderSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NameAvailabilityException: NameAvailabilityExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    Password: PasswordSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkmailserviceCreateavailabilityconfigurationModel.CreateAvailabilityConfigurationHeaders,
      body: 'CreateAvailabilityConfigurationRequest',
      response: {
        200: 'CreateAvailabilityConfigurationResponse',
        480: 'OrganizationNotFoundException',
        481: 'OrganizationStateException',
        482: 'NameAvailabilityException',
        483: 'InvalidParameterException',
        484: 'LimitExceededException',
      },
      detail: {
        tags: [],
        description:
          'Creates an <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
        operationId: 'CreateAvailabilityConfiguration',
      },
    },
  )
