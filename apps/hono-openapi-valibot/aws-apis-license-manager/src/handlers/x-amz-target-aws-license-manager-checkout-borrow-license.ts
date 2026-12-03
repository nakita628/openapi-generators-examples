import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  CheckoutBorrowLicenseResponseSchema,
  CheckoutBorrowLicenseRequestSchema,
  NoEntitlementsAllowedExceptionSchema,
  EntitlementNotAllowedExceptionSchema,
  UnsupportedDigitalSignatureMethodExceptionSchema,
  RedirectExceptionSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerCheckoutBorrowLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
  describeRoute({
    operationId: 'CheckoutBorrowLicense',
    description: 'Checks out the specified license for offline use.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CheckoutBorrowLicenseResponseSchema) } },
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
        description: 'EntitlementNotAllowedException',
        content: { 'application/json': { schema: resolver(EntitlementNotAllowedExceptionSchema) } },
      },
      '485': {
        description: 'UnsupportedDigitalSignatureMethodException',
        content: {
          'application/json': {
            schema: resolver(UnsupportedDigitalSignatureMethodExceptionSchema),
          },
        },
      },
      '486': {
        description: 'RedirectException',
        content: { 'application/json': { schema: resolver(RedirectExceptionSchema) } },
      },
      '487': {
        description: 'AuthorizationException',
        content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
      },
      '488': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '489': {
        description: 'RateLimitExceededException',
        content: { 'application/json': { schema: resolver(RateLimitExceededExceptionSchema) } },
      },
      '490': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSLicenseManager.CheckoutBorrowLicense'),
    }),
  ),
  validator('json', CheckoutBorrowLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
