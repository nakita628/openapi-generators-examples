import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxBooleanSchema,
  BoxLongSchema,
  CreateLicenseConfigurationRequestSchema,
  CreateLicenseConfigurationResponseSchema,
  InvalidParameterValueExceptionSchema,
  LicenseCountingTypeSchema,
  ProductInformationSchema,
  ProductInformationFilterSchema,
  ProductInformationFilterListSchema,
  ProductInformationListSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  StringListSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerCreatelicenseconfigurationModel } from './model'

export const xAmzTargetAwslicensemanagerCreatelicenseconfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxBoolean: BoxBooleanSchema,
    BoxLong: BoxLongSchema,
    CreateLicenseConfigurationRequest: CreateLicenseConfigurationRequestSchema,
    CreateLicenseConfigurationResponse: CreateLicenseConfigurationResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseCountingType: LicenseCountingTypeSchema,
    ProductInformation: ProductInformationSchema,
    ProductInformationFilter: ProductInformationFilterSchema,
    ProductInformationFilterList: ProductInformationFilterListSchema,
    ProductInformationList: ProductInformationListSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwslicensemanagerCreatelicenseconfigurationModel.CreateLicenseConfigurationHeaders,
    body: 'CreateLicenseConfigurationRequest',
    response: {
      200: 'CreateLicenseConfigurationResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'ResourceLimitExceededException',
      483: 'AuthorizationException',
      484: 'AccessDeniedException',
      485: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a license configuration.</p> <p>A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), license affinity to host (how long a license must be associated with a host), and the number of licenses purchased and used.</p>',
      operationId: 'CreateLicenseConfiguration',
    },
  })
