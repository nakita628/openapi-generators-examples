import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  FilterLimitExceededExceptionSchema,
  ListUsageForLicenseConfigurationResponseSchema,
  ListUsageForLicenseConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListUsageForLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
  describeRoute({
    operationId: 'ListUsageForLicenseConfiguration',
    description:
      'Lists all license usage records for a license configuration, displaying license consumption details by resource at a selected point in time. Use this action to audit the current license consumption for any license inventory and configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListUsageForLicenseConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'FilterLimitExceededException',
        content: { 'application/json': { schema: resolver(FilterLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSLicenseManager.ListUsageForLicenseConfiguration'),
    }),
  ),
  validator('json', ListUsageForLicenseConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
