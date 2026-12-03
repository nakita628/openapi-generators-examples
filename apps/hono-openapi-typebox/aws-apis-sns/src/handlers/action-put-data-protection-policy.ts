import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  AuthorizationErrorExceptionSchema,
  NotFoundExceptionSchema,
  InvalidSecurityExceptionSchema,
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

export const actionPutDataProtectionPolicyHandler = new Hono()
  .get(
    '/#Action=PutDataProtectionPolicy',
    describeRoute({
      operationId: 'GET_PutDataProtectionPolicy',
      description:
        'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ResourceArn: Type.String(),
          DataProtectionPolicy: Type.String(),
          Action: Type.Literal('PutDataProtectionPolicy'),
          Version: Type.Literal('2010-03-31'),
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
    '/#Action=PutDataProtectionPolicy',
    describeRoute({
      operationId: 'POST_PutDataProtectionPolicy',
      description:
        'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InternalErrorExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'AuthorizationErrorException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AuthorizationErrorExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidSecurityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSecurityExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('PutDataProtectionPolicy'),
          Version: Type.Literal('2010-03-31'),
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
