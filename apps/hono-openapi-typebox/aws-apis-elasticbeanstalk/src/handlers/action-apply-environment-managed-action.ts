import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplyEnvironmentManagedActionResultSchema,
  ElasticBeanstalkServiceExceptionSchema,
  ManagedActionInvalidStateExceptionSchema,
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

export const actionApplyEnvironmentManagedActionHandler = new Hono()
  .get(
    '/#Action=ApplyEnvironmentManagedAction',
    describeRoute({
      operationId: 'GET_ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApplyEnvironmentManagedActionResultSchema)),
            },
          },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ManagedActionInvalidStateException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ManagedActionInvalidStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          EnvironmentName: Type.Optional(Type.String()),
          EnvironmentId: Type.Optional(Type.String()),
          ActionId: Type.String(),
          Action: Type.Literal('ApplyEnvironmentManagedAction'),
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
    '/#Action=ApplyEnvironmentManagedAction',
    describeRoute({
      operationId: 'POST_ApplyEnvironmentManagedAction',
      description:
        'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ApplyEnvironmentManagedActionResultSchema)),
            },
          },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ElasticBeanstalkServiceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ManagedActionInvalidStateException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ManagedActionInvalidStateExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ApplyEnvironmentManagedAction'),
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
