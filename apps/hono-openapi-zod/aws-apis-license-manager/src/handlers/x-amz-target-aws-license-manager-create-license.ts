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
  RedirectExceptionSchema,
  CreateLicenseResponseSchema,
  CreateLicenseRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerCreateLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
  describeRoute({
    operationId: 'CreateLicense',
    description: 'Creates a license.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateLicenseResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '482': {
        description: 'RedirectException',
        content: { 'application/json': { schema: resolver(RedirectExceptionSchema) } },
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
      '486': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSLicenseManager.CreateLicense'),
    }),
  ),
  validator('json', CreateLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
