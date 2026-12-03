import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  FilterLimitExceededExceptionSchema,
  ListLicenseConfigurationsResponseSchema,
  ListLicenseConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListLicenseConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
  describeRoute({
    operationId: 'ListLicenseConfigurations',
    description: 'Lists the license configurations for your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListLicenseConfigurationsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '482': {
        description: 'FilterLimitExceededException',
        content: { 'application/json': { schema: resolver(FilterLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'AuthorizationException',
        content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'RateLimitExceededException',
        content: { 'application/json': { schema: resolver(RateLimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListLicenseConfigurations'),
    }),
  ),
  validator('json', ListLicenseConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
