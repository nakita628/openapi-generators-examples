import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterNotFoundFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  LoggingStatusSchema,
  BucketNotFoundFaultSchema,
  InsufficientS3BucketPolicyFaultSchema,
  InvalidS3KeyPrefixFaultSchema,
  InvalidS3BucketNameFaultSchema,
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

export const actionEnableLoggingHandler = new Hono()
  .get(
    '/#Action=EnableLogging',
    describeRoute({
      operationId: 'GET_EnableLogging',
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(LoggingStatusSchema)) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'BucketNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BucketNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'InsufficientS3BucketPolicyFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientS3BucketPolicyFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidS3KeyPrefixFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3KeyPrefixFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidS3BucketNameFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3BucketNameFaultSchema)) },
          },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
          BucketName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          S3KeyPrefix: Type.Optional(Type.String({ maxLength: 2147483647 })),
          LogDestinationType: Type.Optional(
            Type.Union([Type.Literal('s3'), Type.Literal('cloudwatch')]),
          ),
          LogExports: Type.Optional(Type.Array(StringSchema)),
          Action: Type.Literal('EnableLogging'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=EnableLogging',
    describeRoute({
      operationId: 'POST_EnableLogging',
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(LoggingStatusSchema)) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'BucketNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(BucketNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'InsufficientS3BucketPolicyFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientS3BucketPolicyFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidS3KeyPrefixFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3KeyPrefixFaultSchema)) },
          },
        },
        '484': {
          description: 'InvalidS3BucketNameFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidS3BucketNameFaultSchema)) },
          },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterStateFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('EnableLogging'), Version: Type.Literal('2012-12-01') }),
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
