import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  EntityAlreadyExistsExceptionSchema,
  EntityTemporarilyUnmodifiableExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidAuthenticationCodeExceptionSchema,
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

export const actionEnableMfaDeviceHandler = new Hono()
  .get(
    '/#Action=EnableMFADevice',
    describeRoute({
      operationId: 'GET_EnableMFADevice',
      description:
        'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityTemporarilyUnmodifiableException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityTemporarilyUnmodifiableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidAuthenticationCodeException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidAuthenticationCodeExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '484': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          UserName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
          SerialNumber: Type.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
          AuthenticationCode1: Type.String({ pattern: '[\\d]+', minLength: 6, maxLength: 6 }),
          AuthenticationCode2: Type.String({ pattern: '[\\d]+', minLength: 6, maxLength: 6 }),
          Action: Type.Literal('EnableMFADevice'),
          Version: Type.Literal('2010-05-08'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableMFADevice',
    describeRoute({
      operationId: 'POST_EnableMFADevice',
      description:
        'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'EntityAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityAlreadyExistsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EntityTemporarilyUnmodifiableException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EntityTemporarilyUnmodifiableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidAuthenticationCodeException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidAuthenticationCodeExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '484': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
        '486': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('EnableMFADevice'),
          Version: Type.Literal('2010-05-08'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
