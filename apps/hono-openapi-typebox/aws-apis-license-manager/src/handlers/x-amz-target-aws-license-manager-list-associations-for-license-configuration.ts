import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(
                toStandardSchemaV1(ListAssociationsForLicenseConfigurationResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'FilterLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FilterLimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServerInternalException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerInternalExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AuthorizationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthorizationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'RateLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RateLimitExceededExceptionSchema)),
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
          'x-amz-target': Type.Literal('AWSLicenseManager.ListAssociationsForLicenseConfiguration'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ListAssociationsForLicenseConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
