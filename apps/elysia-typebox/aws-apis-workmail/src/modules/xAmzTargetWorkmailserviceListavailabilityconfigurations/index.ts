import { Elysia } from 'elysia'
import {
  AvailabilityConfigurationSchema,
  AvailabilityConfigurationListSchema,
  AvailabilityProviderTypeSchema,
  DomainNameSchema,
  ExternalUserNameSchema,
  LambdaArnSchema,
  LambdaAvailabilityProviderSchema,
  ListAvailabilityConfigurationsRequestSchema,
  ListAvailabilityConfigurationsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  RedactedEwsAvailabilityProviderSchema,
  TimestampSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceListavailabilityconfigurationsModel } from './model'

export const xAmzTargetWorkmailserviceListavailabilityconfigurations = new Elysia()
  .model({
    AvailabilityConfiguration: AvailabilityConfigurationSchema,
    AvailabilityConfigurationList: AvailabilityConfigurationListSchema,
    AvailabilityProviderType: AvailabilityProviderTypeSchema,
    DomainName: DomainNameSchema,
    ExternalUserName: ExternalUserNameSchema,
    LambdaArn: LambdaArnSchema,
    LambdaAvailabilityProvider: LambdaAvailabilityProviderSchema,
    ListAvailabilityConfigurationsRequest: ListAvailabilityConfigurationsRequestSchema,
    ListAvailabilityConfigurationsResponse: ListAvailabilityConfigurationsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    RedactedEwsAvailabilityProvider: RedactedEwsAvailabilityProviderSchema,
    Timestamp: TimestampSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetWorkmailserviceListavailabilityconfigurationsModel.ListAvailabilityConfigurationsQuery,
      headers:
        XAmzTargetWorkmailserviceListavailabilityconfigurationsModel.ListAvailabilityConfigurationsHeaders,
      body: 'ListAvailabilityConfigurationsRequest',
      response: {
        200: 'ListAvailabilityConfigurationsResponse',
        480: 'OrganizationNotFoundException',
        481: 'OrganizationStateException',
      },
      detail: {
        tags: [],
        description:
          "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
        operationId: 'ListAvailabilityConfigurations',
      },
    },
  )
