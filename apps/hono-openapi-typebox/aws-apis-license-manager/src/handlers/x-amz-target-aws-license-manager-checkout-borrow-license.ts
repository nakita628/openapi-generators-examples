import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetAwsLicenseManagerCheckoutBorrowLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
  describeRoute({
    operationId: 'CheckoutBorrowLicense',
    description: 'Checks out the specified license for offline use.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CheckoutBorrowLicenseResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoEntitlementsAllowedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoEntitlementsAllowedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EntitlementNotAllowedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntitlementNotAllowedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'UnsupportedDigitalSignatureMethodException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedDigitalSignatureMethodExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'RedirectException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RedirectExceptionSchema)) },
        },
      },
      '487': {
        description: 'AuthorizationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuthorizationExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '489': {
        description: 'RateLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RateLimitExceededExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSLicenseManager.CheckoutBorrowLicense'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CheckoutBorrowLicenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
