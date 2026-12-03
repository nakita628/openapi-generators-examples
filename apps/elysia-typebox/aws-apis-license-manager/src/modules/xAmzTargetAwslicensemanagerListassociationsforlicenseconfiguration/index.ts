import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxIntegerSchema,
  DateTimeSchema,
  FilterLimitExceededExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LicenseConfigurationAssociationSchema,
  LicenseConfigurationAssociationsSchema,
  ListAssociationsForLicenseConfigurationRequestSchema,
  ListAssociationsForLicenseConfigurationResponseSchema,
  RateLimitExceededExceptionSchema,
  ResourceTypeSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerListassociationsforlicenseconfigurationModel } from './model'

export const xAmzTargetAwslicensemanagerListassociationsforlicenseconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxInteger: BoxIntegerSchema,
    DateTime: DateTimeSchema,
    FilterLimitExceededException: FilterLimitExceededExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseConfigurationAssociation: LicenseConfigurationAssociationSchema,
    LicenseConfigurationAssociations: LicenseConfigurationAssociationsSchema,
    ListAssociationsForLicenseConfigurationRequest:
      ListAssociationsForLicenseConfigurationRequestSchema,
    ListAssociationsForLicenseConfigurationResponse:
      ListAssociationsForLicenseConfigurationResponseSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerListassociationsforlicenseconfigurationModel.ListAssociationsForLicenseConfigurationHeaders,
      body: 'ListAssociationsForLicenseConfigurationRequest',
      response: {
        200: 'ListAssociationsForLicenseConfigurationResponse',
        480: 'InvalidParameterValueException',
        481: 'FilterLimitExceededException',
        482: 'ServerInternalException',
        483: 'AuthorizationException',
        484: 'AccessDeniedException',
        485: 'RateLimitExceededException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the resource associations for the specified license configuration.</p> <p>Resource associations need not consume licenses from a license configuration. For example, an AMI or a stopped instance might not consume a license (depending on the license rules).</p>',
        operationId: 'ListAssociationsForLicenseConfiguration',
      },
    },
  )
