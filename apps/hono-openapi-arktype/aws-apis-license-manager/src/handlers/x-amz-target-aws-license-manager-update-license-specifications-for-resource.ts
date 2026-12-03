import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  UpdateLicenseSpecificationsForResourceResponseSchema,
  UpdateLicenseSpecificationsForResourceRequestSchema,
  InvalidResourceStateExceptionSchema,
  LicenseUsageExceptionSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerUpdateLicenseSpecificationsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    describeRoute({
      operationId: 'UpdateLicenseSpecificationsForResource',
      description:
        '<p>Adds or removes the specified license configurations for the specified Amazon Web Services resource.</p> <p>You can update the license specifications of AMIs, instances, and hosts. You cannot update the license specifications for launch templates and CloudFormation templates, as they send license configurations to the operation that creates the resource.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateLicenseSpecificationsForResourceResponseSchema),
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
          description: 'InvalidResourceStateException',
          content: {
            'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) },
          },
        },
        '482': {
          description: 'LicenseUsageException',
          content: { 'application/json': { schema: resolver(LicenseUsageExceptionSchema) } },
        },
        '483': {
          description: 'ServerInternalException',
          content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
        },
        '484': {
          description: 'AuthorizationException',
          content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '486': {
          description: 'RateLimitExceededException',
          content: { 'application/json': { schema: resolver(RateLimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.UpdateLicenseSpecificationsForResource'",
      }),
    ),
    validator('json', UpdateLicenseSpecificationsForResourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
