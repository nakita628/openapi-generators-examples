import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InsufficientPrivilegesExceptionSchema,
  ElasticBeanstalkServiceExceptionSchema,
  OperationInProgressExceptionSchema,
  DeletePlatformVersionResultSchema,
  PlatformVersionStillReferencedExceptionSchema,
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

export const actionDeletePlatformVersionHandler = new Hono()
  .get(
    '/#Action=DeletePlatformVersion',
    describeRoute({
      operationId: 'GET_DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeletePlatformVersionResultSchema)) },
          },
        },
        '480': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PlatformVersionStillReferencedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PlatformVersionStillReferencedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          PlatformArn: Type.Optional(Type.String()),
          Action: Type.Literal('DeletePlatformVersion'),
          Version: Type.Literal('2010-12-01'),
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
    '/#Action=DeletePlatformVersion',
    describeRoute({
      operationId: 'POST_DeletePlatformVersion',
      description: 'Deletes the specified version of a custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeletePlatformVersionResultSchema)) },
          },
        },
        '480': {
          description: 'OperationInProgressException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(OperationInProgressExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'PlatformVersionStillReferencedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(PlatformVersionStillReferencedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeletePlatformVersion'),
          Version: Type.Literal('2010-12-01'),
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
