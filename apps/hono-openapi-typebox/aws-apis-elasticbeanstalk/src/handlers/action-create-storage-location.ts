import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InsufficientPrivilegesExceptionSchema,
  TooManyBucketsExceptionSchema,
  CreateStorageLocationResultMessageSchema,
  S3SubscriptionRequiredExceptionSchema,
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

export const actionCreateStorageLocationHandler = new Hono()
  .get(
    '/#Action=CreateStorageLocation',
    describeRoute({
      operationId: 'GET_CreateStorageLocation',
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateStorageLocationResultMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyBucketsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyBucketsExceptionSchema)) },
          },
        },
        '481': {
          description: 'S3SubscriptionRequiredException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(S3SubscriptionRequiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateStorageLocation'),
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
    '/#Action=CreateStorageLocation',
    describeRoute({
      operationId: 'POST_CreateStorageLocation',
      description:
        'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateStorageLocationResultMessageSchema)),
            },
          },
        },
        '480': {
          description: 'TooManyBucketsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyBucketsExceptionSchema)) },
          },
        },
        '481': {
          description: 'S3SubscriptionRequiredException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(S3SubscriptionRequiredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateStorageLocation'),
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
