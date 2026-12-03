import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxIntegerSchema,
  BoxLongSchema,
  DateTimeSchema,
  FilterSchema,
  FilterLimitExceededExceptionSchema,
  FilterNameSchema,
  FilterValueSchema,
  FilterValuesSchema,
  FiltersSchema,
  InvalidParameterValueExceptionSchema,
  LicenseConfigurationUsageSchema,
  LicenseConfigurationUsageListSchema,
  ListUsageForLicenseConfigurationRequestSchema,
  ListUsageForLicenseConfigurationResponseSchema,
  RateLimitExceededExceptionSchema,
  ResourceTypeSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerListusageforlicenseconfigurationModel } from './model'

export const xAmzTargetAwslicensemanagerListusageforlicenseconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxInteger: BoxIntegerSchema,
    BoxLong: BoxLongSchema,
    DateTime: DateTimeSchema,
    Filter: FilterSchema,
    FilterLimitExceededException: FilterLimitExceededExceptionSchema,
    FilterName: FilterNameSchema,
    FilterValue: FilterValueSchema,
    FilterValues: FilterValuesSchema,
    Filters: FiltersSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseConfigurationUsage: LicenseConfigurationUsageSchema,
    LicenseConfigurationUsageList: LicenseConfigurationUsageListSchema,
    ListUsageForLicenseConfigurationRequest: ListUsageForLicenseConfigurationRequestSchema,
    ListUsageForLicenseConfigurationResponse: ListUsageForLicenseConfigurationResponseSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerListusageforlicenseconfigurationModel.ListUsageForLicenseConfigurationHeaders,
      body: 'ListUsageForLicenseConfigurationRequest',
      response: {
        200: 'ListUsageForLicenseConfigurationResponse',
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
          'Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration.',
        operationId: 'ListUsageForLicenseConfiguration',
      },
    },
  )
