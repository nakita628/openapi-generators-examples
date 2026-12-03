import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CheckoutLicenseResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoEntitlementsAllowedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoEntitlementsAllowedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedDigitalSignatureMethodException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(UnsupportedDigitalSignatureMethodExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'RedirectException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RedirectExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'AuthorizationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthorizationExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'RateLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RateLimitExceededExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSLicenseManager.CheckoutLicense'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CheckoutLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
