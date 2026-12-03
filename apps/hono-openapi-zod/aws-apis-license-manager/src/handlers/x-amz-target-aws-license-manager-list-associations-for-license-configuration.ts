import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ListAssociationsForLicenseConfigurationResponseSchema,
  ListAssociationsForLicenseConfigurationRequestSchema,
  FilterLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListAssociationsForLicenseConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    describeRoute({
      operationId: 'ListAssociationsForLicenseConfiguration',
      description:
        '<p>Lists the resource associations for the specified license configuration.</p> <p>Resource associations need not consume licenses from a license configuration. For example, an AMI or a stopped instance might not consume a license (depending on the license rules).</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListAssociationsForLicenseConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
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
        'x-amz-target': z.literal('AWSLicenseManager.ListAssociationsForLicenseConfiguration'),
      }),
    ),
    validator('json', ListAssociationsForLicenseConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
