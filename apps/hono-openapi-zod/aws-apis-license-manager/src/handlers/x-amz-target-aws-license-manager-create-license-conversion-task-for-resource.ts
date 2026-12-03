import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
  CreateLicenseConversionTaskForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerCreateLicenseConversionTaskForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    describeRoute({
      operationId: 'CreateLicenseConversionTaskForResource',
      description: 'Creates a new license conversion task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(CreateLicenseConversionTaskForResourceResponseSchema),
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
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
        'x-amz-target': z.literal('AWSLicenseManager.CreateLicenseConversionTaskForResource'),
      }),
    ),
    validator('json', CreateLicenseConversionTaskForResourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
