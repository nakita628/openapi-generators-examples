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
  ResourceNotFoundExceptionSchema,
  NoEntitlementsAllowedExceptionSchema,
  UnsupportedDigitalSignatureMethodExceptionSchema,
  RedirectExceptionSchema,
  CheckoutLicenseResponseSchema,
  CheckoutLicenseRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerCheckoutLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
  describeRoute({
    operationId: 'CheckoutLicense',
    description:
      '<p>Checks out the specified license.</p> <note> <p>If the account that created the license is the same that is performing the check out, you must specify the account as the beneficiary.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CheckoutLicenseResponseSchema) } },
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
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'NoEntitlementsAllowedException',
        content: { 'application/json': { schema: resolver(NoEntitlementsAllowedExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedDigitalSignatureMethodException',
        content: {
          'application/json': {
            schema: resolver(UnsupportedDigitalSignatureMethodExceptionSchema),
          },
        },
      },
      '485': {
        description: 'RedirectException',
        content: { 'application/json': { schema: resolver(RedirectExceptionSchema) } },
      },
      '486': {
        description: 'AuthorizationException',
        content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
      },
      '487': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '488': {
        description: 'RateLimitExceededException',
        content: { 'application/json': { schema: resolver(RateLimitExceededExceptionSchema) } },
      },
      '489': {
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
      'x-amz-target': z.literal('AWSLicenseManager.CheckoutLicense'),
    }),
  ),
  validator('json', CheckoutLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
